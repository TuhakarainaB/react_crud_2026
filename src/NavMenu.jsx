import { useEffect, useState } from "react"
import {Link} from "react-router"
import {supabase} from "./supabase"

export default function NavMenu()
{
    // setup state for models from database
    // use this text as basic for nav links
    const [model, setModel] = useState([])

    useEffect(
        () => {
            const fetchModels = async () => {
                const {data, error} = await supabase.from('truck').select('id, model')
                if(error)
                {
                    console.error(error)
                }
                else 
                {
                    // update component state with fetched data
                    setModel(data)
                }
            }
            fetchModels()
        }, []
    )

    return(
        <nav>
            <ul>
                {
                    model.map(
                        (models) => (
                            <li key={models.id}>
                                <Link to={`/model/${models.id}`}>{models.model}</Link>
                            </li>
                        )
                    )
                }
                <li>
                    <Link to="/admin">Admin Panel</Link>
                </li>
            </ul>
        </nav>
    )
}