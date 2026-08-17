const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt');
const { PrismaClient } = require('../generated/prisma');

const prisma = new PrismaClient();
const SECRET_KEY = 'YOUR_VERY_SECRET_KEY';

const options = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: SECRET_KEY
};

async function verify(jwt_payload, done) {

    try {
        const user = await prisma.user.findUnique({
            where: { id: jwt_payload.id }
        })

        if (user)
            return done(null, user)

        return done(null, false)
    } catch (err) {
        return done(err, false)
    }
}

module.exports = (passport) => {
    passport.use(new JwtStrategy(options, verify))
}