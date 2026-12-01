const group = require('./lib/group');
const channel = require('./lib/channel');
const com = require('./lib/com');
const { checkuser, checkdevice, checkban } = require('./lib/others');

module.exports = {
    group,
    channel,
    com,
    checkuser,
    checkdevice,
    checkban
};