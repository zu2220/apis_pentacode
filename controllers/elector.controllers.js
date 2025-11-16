// {findById} from "../services/elector.services.js";

export const getElectorByDNI = (req, res) => {
    try{
        setTimeout(()=>{
            //codigo de la API

            // llamamos un servicio que nos proporcione la api
            const obj = {
                "dni":"12312312"
            }
            
            return res.status(200).json(obj)

        }, 2000)
    }catch(e){
        console.error(`Error: ${e}`)
    }
}