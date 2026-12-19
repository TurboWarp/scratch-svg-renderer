const test = require('tap').test;
const BitmapAdapter = require('../src/bitmap-adapter');

const checkDataURI = t => {
    const adapter = new BitmapAdapter();
    const bytes = Uint8Array.from({length: 100000}, (_, i) => i);
    const uri = adapter.convertBinaryToDataURI(bytes.buffer, 'image/png');
    t.equal(uri, `data:image/png;base64,${Buffer.from(bytes).toString('base64')}`);
    t.same(adapter.convertDataURIToBinary(uri), bytes);
};

test('bitmap data URI round trip', t => {
    checkDataURI(t);
    t.end();
});

test('large bitmap data URI without native Base64 methods', t => {
    const {toBase64} = Uint8Array.prototype;
    const {fromBase64} = Uint8Array;
    try {
        Uint8Array.prototype.toBase64 = undefined;
        Uint8Array.fromBase64 = undefined;
        checkDataURI(t);
    } finally {
        Uint8Array.prototype.toBase64 = toBase64;
        Uint8Array.fromBase64 = fromBase64;
    }
    t.end();
});
