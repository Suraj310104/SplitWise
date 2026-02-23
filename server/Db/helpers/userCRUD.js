const userModel = require('../models/UserSchema');
const jwt = require('jsonwebtoken');

const userOperation = {
    async AddUser(userObject, response) {
        try {
            const doc = await userModel.create(userObject);
            response.json({ Status: "S", record: doc });
        } catch (err) {
            console.error("Error in AddUser:", err);
            response.json({ Status: "F", error: err.message });
        }
    },

    async login(userObject, response) {
        try {
            const doc = await userModel.findOne(userObject);
            if (doc) {
                jwt.sign({ doc }, 'secretkey', { expiresIn: '1h' }, (err, token) => {
                    if (err) {
                        console.error("JWT Sign error:", err);
                        response.json({ Status: "F", msg: "Error generating token" });
                    } else {
                        response.json({ Status: "S", msg: "welcome bro " + doc.username, token: token });
                    }
                });
            } else {
                response.json({ Status: "F", msg: "Invalid username or password" });
            }
        } catch (err) {
            console.error("Error in login:", err);
            response.json({ Status: "F", msg: "Server error during login" });
        }
    },

    async AddFriend(userObject, response) {
        try {
            const check = await this.Find(userObject.username);
            console.log("Friend check result:", check);
            if (check) {
                const doc = await userModel.findOneAndUpdate(
                    { username: userObject.defaultUser },
                    { "$push": { "friends": userObject.username, "expensis": { "name": userObject.username, "data": {} } } },
                    { "new": true }
                );
                response.json({ Status: "S", msg: "Added succesfully", doc: doc });
            } else {
                console.log("Friend not found status Fail")
                response.json({ Status: "F", msg: "your friend is not registerd yet" });
            }
        } catch (err) {
            console.error("Error in AddFriend:", err);
            response.json({ Status: "F", msg: "Error adding friend" });
        }
    },

    async Find(username) {
        try {
            const doc = await userModel.findOne({ username });
            if (doc) {
                console.log("Found user:", doc.username);
            } else {
                console.log("User not found:", username);
            }
            return doc;
        } catch (err) {
            console.error("Error in Find:", err);
            return null;
        }
    },

    async AddExp(userObject, response) {
        try {
            const doc = await userModel.findOneAndUpdate(
                { username: userObject.username, "expensis.name": userObject.user },
                {
                    '$set': { "expensis.$.data.desc": userObject.inp.description, "expensis.$.data.date": userObject.inp.date },
                    "$inc": { "expensis.$.data.ammount": userObject.inp.amount }
                },
                { "new": true }
            );
            console.log("Exp added:", doc ? doc.username : "null");
            response.json({ Status: "S", msg: "Added succesfully", doc: doc });
        } catch (err) {
            console.error("Error in AddExp:", err);
            response.json({ Status: "F", msg: "Error adding expense" });
        }
    },

    async settle(userObject, response) {
        try {
            const doc = await userModel.findOneAndUpdate(
                { username: userObject.username, "expensis.name": userObject.user },
                { "$inc": { "expensis.$.data.ammount": userObject.val } },
                { "new": true }
            );
            console.log("Settled:", doc ? doc.username : "null");
            response.json({ Status: "S", msg: "Added succesfully", doc: doc });
        } catch (err) {
            console.error("Error in settle:", err);
            response.json({ Status: "F", msg: "Error during settle" });
        }
    }
}

module.exports = userOperation;