// El contrler recibe la peticion y usa el model 
import { getUser } from "../models/UserModels.js";

export const getAllUser = (req, res) =>{

    const user = getUser();
    res.json(user);

}
