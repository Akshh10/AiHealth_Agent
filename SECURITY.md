# Security

## Secrets

Never commit `.env.local`, API keys, tokens, credentials, or private health exports.

The optional Anthropic API key is read server-side. It should never be placed in browser JavaScript.

## Health data

AI Health Vault is designed as a local-first health information project. Do not commit real personal health records to the repository.

## Scope

This project is an evidence organization and analysis system, not a diagnostic device or medical advice service.
