// Las rutas conectan la URL con el controller

import express from 'express'
import { getAllUser } from '../controllers/UserController.js'

const router = express.Router()

router.get("/users", getAllUser)

export default router