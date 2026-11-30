"use strict";

const assert = require("node:assert/strict");

const {set_current_user, set_realm} = require("../src/state_data.ts");
const stream_data = require("../src/stream_data.ts");
const {
    can_generate_stream_email_address,
    get_stream_email_address,
} = require("../src/stream_edit.ts");

const {run_test} = require("./lib/test.cjs");

run_test("get_stream_email_address", () => {
    let address = "announce.747b04693224b5d2f0d409b66ccd3866@zulipdev.com";
    let flags = ["show-sender", "include-footer"];

    let new_address = get_stream_email_address(flags, address);
    assert.equal(
        new_address,
        "announce.747b04693224b5d2f0d409b66ccd3866.show-sender.include-footer@zulipdev.com",
    );

    address = "announce.747b04693224b5d2f0d409b66ccd3866.include-quotes@zulipdev.com";

    new_address = get_stream_email_address(flags, address);
    assert.equal(
        new_address,
        "announce.747b04693224b5d2f0d409b66ccd3866.show-sender.include-footer@zulipdev.com",
    );

    flags = [];

    new_address = get_stream_email_address(flags, address);
    assert.equal(new_address, "announce.747b04693224b5d2f0d409b66ccd3866@zulipdev.com");
});

run_test("can_generate_stream_email_address", ({override_rewire}) => {
    const {make_realm} = require("./lib/example_realm.cjs");
    const {make_stream} = require("./lib/example_stream.cjs");

    set_current_user({is_owner: false, is_admin: true, user_id: 10});
    override_rewire(stream_data, "can_post_messages_in_stream", () => true);

    const sub = make_stream({channel_email_enabled: true});

    set_realm(make_realm({realm_channel_email_enabled: true}));
    assert.equal(can_generate_stream_email_address(sub), true);

    set_realm(make_realm({realm_channel_email_enabled: false}));
    assert.equal(can_generate_stream_email_address(sub), false);

    set_realm(make_realm({realm_channel_email_enabled: true}));
    sub.channel_email_enabled = false;
    assert.equal(can_generate_stream_email_address(sub), false);

    sub.channel_email_enabled = false;
    set_realm(make_realm({realm_channel_email_enabled: false}));
    assert.equal(can_generate_stream_email_address(sub), false);

    set_realm(make_realm({realm_channel_email_enabled: true}));
    sub.channel_email_enabled = true;
    set_current_user({is_owner: false, is_admin: false, user_id: 10});
    assert.equal(can_generate_stream_email_address(sub), false);

    override_rewire(stream_data, "can_post_messages_in_stream", () => false);
    set_current_user({is_owner: true, is_admin: false, user_id: 10});
    assert.equal(can_generate_stream_email_address(sub), false);
});
