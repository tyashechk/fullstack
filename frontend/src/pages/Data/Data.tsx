import { exController } from "@/services/api/controllers/data-controller";
import { dataDto } from "@/types/data/data.type";
import { useEffect, useState } from "react";

const Data= () => {

    const [data, setData] = useState<dataDto[]>()
    const [ti, setTi] = useState(2)
    const but = () => {
        setTi(ti+1)
    }
    
    useEffect (() => {
        exController.data()
        .then((response) => {
            console.log(response)
            setData(response.data)
        })
        .catch((error) => {
            console.log(error)
        })
    },[ti])

    return <div>
        {
            ti
        }
        <button onClick={but}>
            жми
        </button>
        {data?.map((item, index) => (
            <div>
                {index}/{item.name}/{item.age}
            </div>
        ))}
    </div>

};

export default Data;