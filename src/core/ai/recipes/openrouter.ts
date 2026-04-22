import type { Recipe } from '../types.ts';

/**
 * OpenRouter — OpenAI-compatible proxy for embeddings and chat.
 * Provides OpenAI embedding models via https://openrouter.ai/api/v1
 */
export const openrouter: Recipe = {
  id: 'openrouter',
  name: 'OpenRouter',
  tier: 'openai-compat',
  implementation: 'openai-compatible',
  base_url_default: 'https://openrouter.ai/api/v1',
  auth_env: {
    required: ['OPENROUTER_API_KEY'],
    optional: ['OPENROUTER_BASE_URL'],
    setup_url: 'https://openrouter.ai/keys',
  },
  touchpoints: {
    embedding: {
      models: ['openai/text-embedding-3-small', 'openai/text-embedding-3-large'],
      default_dims: 1536,
      cost_per_1m_tokens_usd: 0.02,
      price_last_verified: '2026-04-20',
    },
    expansion: {
      models: [],
      cost_per_1m_tokens_usd: undefined,
      price_last_verified: '2026-04-20',
    },
  },
  setup_hint: 'Get a key at https://openrouter.ai/keys. Set OPENROUTER_API_KEY.',
};
