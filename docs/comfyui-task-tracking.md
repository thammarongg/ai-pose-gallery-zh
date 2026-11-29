# ComfyUI task connection and recovery

The workbench submits each generation as one ComfyUI prompt and saves the task ID. When the page is refreshed, the network comes back, or a tab is restored, it queries the original task; it does not resubmit `/prompt`. If the submit response is lost, the backend may already have accepted the task, so check the queue manually first; a network error is not grounds for a safe retry.

## Live connection and HTTP fallback

- A WebSocket is opened before submitting, using a `clientId` identical to the `client_id` sent to `/prompt`. A failed connection does not block submission.
- As soon as a `prompt_id` is returned and the recovery record is saved, history is queried immediately to catch fast tasks that finished before the subscription, such as fully cached ones.
- While the WebSocket is healthy, lifecycle and sampling events update progress, and history is reconciled every 30 seconds. `status` only triggers a queue query, at most once every 3 seconds; the shared queue total is not treated as the current task's state.
- When the WebSocket is disconnected, HTTP polls every 3 seconds; reconciliation runs immediately when the connection recovers, the network comes back, or the page becomes visible again. Transient HTTP failures are also retried after 3 seconds; HTTP 401/403 stops the current tracking and keeps the task record, so tracking can resume once credentials are fixed.
- Completion, error, and interruption events, as well as `executing` events with an empty node, immediately trigger a history query. A completion event may arrive before history is written, so it briefly retries at 500 ms intervals before continuing with fallback queries.
- Images are downloaded after history confirms the outputs; a single `executed` node event does not mean the whole task succeeded. All HTTP reconciliation runs serially so requests don't pile up during bursts of events.

The node progress percentage reflects only the current node. Some nodes emit no sampling events, so a long stretch without progress messages does not mean the task failed. Browser background timers may be throttled; reactivating the page reconciles status immediately.

Only execution events matching the current `prompt_id` are accepted. When ComfyUI reconnects it may send current-node messages without a `prompt_id`; these are not used to confirm task ownership and are filled in by HTTP reconciliation.

## Browser storage and recovery

Pending tasks and generation history are stored in the current browser's IndexedDB; saved state is updated only after the transaction commits successfully. Reference images and generated results are converted into persistable data so temporary Blob URLs don't break after a refresh. Generation snapshots store the recipe, parameters, and the workflow actually submitted, but do not copy the API key or endpoint from the provider configuration.

When storage is unavailable, generation is paused to avoid overwriting unknown tasks. A timeout or stopping the wait does not cancel backend execution. Clicking "Stop tracking (doesn't cancel backend)" clears the current pending record, but the backend task may keep running, so check the queue before the next submission. If the service restarts or history is cleared, the original task may not be found, and the workbench will not resubmit automatically.

## Native ComfyUI and optional gateway

Native ComfyUI sends task events over `/ws?clientId=...`. This project does not add a remote authentication protocol to the ComfyUI backend.

If you put a self-maintained authentication gateway in front of the access address, note that browsers cannot set an Authorization header directly on a WebSocket. An optional convention is to request the subprotocols `comfyui` and `comfyui-auth.<token>`; the gateway verifies the credentials and Origin, echoes back only the fixed subprotocol `comfyui`, and strips the credentials before forwarding to the backend. This is a convention between the gateway and the web page, not a native ComfyUI capability; you must configure gateway support yourself. HTTP requests continue to use Bearer Authorization.

Don't put tokens in URLs, screenshots, or logs. For a gateway that isn't configured with this convention, first check its actual authentication method; a successful HTTP connection test is no substitute for verifying the WebSocket handshake.
