import express, { Application} from "express"
import { dbConnect } from "./config/dbConnect";
import todoRoute from "./route/route";


const app:Application = express()

const port =  9000;

app.use(express.json())
app.use("/",todoRoute)
dbConnect()

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})