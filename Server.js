import express from 'express'
import UserRoutes from "./routes/UserRoutes.js"

const app = express()
app.use(express.json())


app.use("/apo", UserRoutes)

app.get("/", (req,res)=>{
    res.send("Servidor funcionando")
})

app.listen(3000, ()=>{

    console.log('Server corriendo en el puerto 3000')

})

