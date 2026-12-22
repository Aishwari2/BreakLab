import {
  EngineError,
  type State,
  type Action,
  type FailureKind,
} from "./engine";

export type Request = {
  id: number;
  source: string;
  initial: State;
  actions: Action[];
};
export type Reply =
  | { type: "ready" }
  | { type: "result"; id: number; trace: State[] }
  | { type: "error"; id: number; kind: FailureKind; step: number };

let sequence = 0;

// Each case owns its worker so cancellation also releases the WASM instance.
export async function run(
  source: string,
  initial: State,
  actions: Action[],
  signal: AbortSignal,
): Promise<State[]> {
  signal.throwIfAborted();
  const id = ++sequence;
  let worker: Worker;
  try {
    worker = new Worker(new URL("./worker.ts", import.meta.url), {
      type: "module",
    });
  } catch {
    throw new EngineError("load", 1);
  }
  let timer: ReturnType<typeof setTimeout>;
  let cancel: () => void;
  try {
    return await new Promise<State[]>((resolve, reject) => {
      cancel = () => reject(signal.reason);
      signal.addEventListener("abort", cancel);
      const failed = () => reject(new EngineError("load", 1));
      worker.onerror = failed;
      worker.onmessageerror = failed;
      timer = setTimeout(failed, 10000);
      let ready = false;
      worker.onmessage = ({ data }: MessageEvent<Reply>) => {
        if (data.type === "ready") {
          if (ready) return;
          ready = true;
          clearTimeout(timer);
          timer = setTimeout(
            () => reject(new EngineError("resource", 1)),
            2000,
          );
          try {
            worker.postMessage({
              id,
              source,
              initial,
              actions,
            } satisfies Request);
          } catch {
            failed();
          }
          return;
        }
        if (!ready || data.id !== id) return;
        if (data.type === "error")
          reject(new EngineError(data.kind, data.step));
        else resolve(data.trace);
      };
    });
  } finally {
    clearTimeout(timer!);
    signal.removeEventListener("abort", cancel!);
    worker.terminate();
  }
}
