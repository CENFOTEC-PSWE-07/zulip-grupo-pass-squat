* [`GET /streams/{stream_id}/email_address`](/api/get-stream-email-address):
  Restricted address generation to organization administrators and owners,
  and disabled it when channel email is disabled for the channel or organization.
* [`PATCH /streams/{stream_id}`](/api/update-stream): Added
  `channel_email_enabled` to control email delivery to a channel. The setting
  is also included in channel objects and channel update events.
* Added the `channel_email_enabled` organization setting to `PATCH /realm` and
  `POST /register`, which controls email delivery to all channels in the organization.
