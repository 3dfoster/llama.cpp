/**
 * thinkingStore - Session-only toggle for Qwen3-style "thinking" mode.
 *
 * When enabled, the chat request includes:
 *   chat_template_kwargs: { enable_thinking: true }
 * and sampling params are set to: temperature=1.0, top_p=0.95, top_k=20, min_p=0.0
 *
 * When disabled:
 *   chat_template_kwargs: { enable_thinking: false }
 * and sampling params are set to: temperature=0.7, top_p=0.8, top_k=20, min_p=0.0
 *
 * State is not persisted — resets to ON each session.
 */

let thinkingEnabled = $state(true);

export const thinkingStore = {
	get enabled() {
		return thinkingEnabled;
	},
	toggle() {
		thinkingEnabled = !thinkingEnabled;
	}
};
