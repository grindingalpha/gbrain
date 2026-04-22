import type { Recipe } from '../types.ts';

/**
 * xAI (Grok) — OpenAI-compatible endpoint via meshapi.ai.
 * Accepts arbitrary model IDs (grok-4.1-fast, etc.).
 */
export const xai: Recipe = {
  id: 'xai',
  name: 'xAI / Grok (via meshapi)',
  tier: 'openai-compat',
  implementation: 'openai-compatible',
  base_url_default: 'https://api.meshapi.ai',
  auth_env: {
    required: ['XAI_API_KEY'],
    optional: ['XAI_BASE_URL'],
    setup_url: '',
  },
  touchpoints: {
    embedding: {
      // Accepts arbitrary OpenAI-compatible model IDs
      models: ['placeholder'], // non-empty to pass availability check
      default_dims: 1024,
      cost_per_1m_tokens_usd: undefined,
      price_last_verified: '2026-04-20',
    },
    expansion: {
      models: [],
      cost_per_1m_tokens_usd: undefined,
      price_last_verified: '2026-04-20',
    },
  },
  setup_hint: 'Set XAI_API_KEY and optionally XAI_BASE_URL (default: https://api.meshapi.ai). Pass --embedding-model xai:<model-id> --embedding-dimensions <N>.',
};
