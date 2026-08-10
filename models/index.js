const User = require("./user");
const Bus = require("./bus");
const Booking = require("./booking");


// User → Booking
User.hasMany(Booking, {
    foreignKey: "userId"
});

Booking.belongsTo(User, {
    foreignKey: "userId"
});


// Bus → Booking
Bus.hasMany(Booking, {
    foreignKey: "busId"
});

Booking.belongsTo(Bus, {
    foreignKey: "busId"
});


module.exports = {
    User,
    Bus,
    Booking
};