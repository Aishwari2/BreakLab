import { EngineError, execute, warmup } from "./engine";
import type { Request, Reply } from "./client";

function send(reply: Reply) {
  self.postMessage(reply);
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  const { id, source, initial, actions } = data;
  try {
    const trace = await execute(source, initial, actions);
    send({ type: "result", id, trace });
  } catch (error) {
    const { kind, step } =
      error instanceof EngineError ? error : new EngineError("resource", 1);
    send({ type: "error", id, kind, step });
  }
};

warmup().then(
  () => send({ type: "ready" }),
  () => {
    throw new Error("Interpreter unavailable");
  },
);
