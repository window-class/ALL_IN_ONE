import express from 'express';

import { getUserById } from '../controllers/UserCont.js';

const userRoute = express.Router();
      userRoute.get("/getUserById/:id", getUserById);

      export default userRoute;

//Get User By Id: http://localhost:8080/api/getUserById/id