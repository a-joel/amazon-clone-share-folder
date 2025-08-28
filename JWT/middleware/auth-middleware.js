const jwt = require('jsonwebtoken');

const authMiddleware = (allowedRoles=[]) => {
        return (req, res, next) => {
                //Request token
                const authHeaders = req.headers.authorization;


                //Token validation
                if(!authHeaders || !authHeaders.startsWith('Bearer')) {
                        return res.status(401).send({message: "Token Invalid"});
                }

                //Savin' the token in the token variable
                const token = authHeaders.split(" ")[1];

                try{
                        //Decoding the token for authorisation
                        const decoded = jwt.verify(token, "theycallmemaster");
                        req.user = decoded;
                        console.log(decoded);
                        
                        //The actual authorisation
                        const userRole = decoded.role;
                        console.log(userRole);
                        
                        if(userRole === "ceo") {
                                return next();
                        }

                        if(userRole === 'consumer') {
                                if(req.method === "GET") {
                                        return next();
                                }
                        }else{
                                console.log("Forbidden", userRole);
                                
                                return res.status(403).send({message: "This not allowd for you"});
                        }
                }catch(error){
                        console.log(error);
                        res.send({message: error});
                }
        }
}

module.exports = authMiddleware;