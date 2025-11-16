import { Router } from "express";
import {getElectorByDNI} from '../controllers/elector.controllers.js'

export const router = Router();

//Ruta para obtener los electores

export const getElector = router.get('/:dni', getElectorByDNI)