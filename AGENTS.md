# Architecture rules
- Keep AI providers, prompts, credentials and gateway state handling in server-only modules; browser pages use an authenticated streaming HTTP route so long calls can progress and be stopped.
- Keep shopping-list validation and schemas in a client-safe module; validate requests and AI output independently to prevent invalid quantities entering editable lists.