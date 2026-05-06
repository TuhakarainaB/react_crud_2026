import {useState, useEffect} from 'react'
import { useParams } from 'react-router'
import {supabase} from './supabase'

export default function ModelDetail()
{
    const {id} = useParams()
    const [modelDetail, setModelDetail] = useState(null)

    useEffect(
        () => {
            const fetchModelDetails = async () => {
                const {data, error} = await supabase.from('truck').select('*').eq('id', id).single()
                if(error)
                {
                    console.error(error)
                }
                else
                {
                    setModelDetail(data)
                }
            }
            fetchModelDetails()
        }, [id]
    )
    
    return(
    <div>
        {
            modelDetail ? (<>
            
                <h1>{modelDetail.model}</h1>
                <h2>{modelDetail.tagline}</h2>
                <p>{modelDetail.content}</p>
                <p><img src={modelDetail.image} alt={modelDetail.model} /></p>
            
            
            </>) : (<p>Loading...</p>)
        }
    </div>
    )
}