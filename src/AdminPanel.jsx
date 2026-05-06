import { useState, useEffect } from "react"
import {supabase} from './supabase'

export default function AdminPanel()
{
    // Our component state variables
    const [models, setModels] = useState([])
    const [newRecord, setNewRecord] = useState(
        {
            model: '',
            tagline: '',
            content: '',
            image: ''
        }
    )
    const [editRecord, setEditRecord] = useState(null)

    // fetch all records from the database table truck
    useEffect(
        () => {
            const fetchModels = async () => {
                const {data, error} = await supabase.from('truck').select('*')
                if(error)
                {
                    console.error(error)
                }
                else
                {
                    setModels(data)
                }
            }
            fetchModels()
        }, []
    )

    // CRUD Function Section

    // Add a new record
    const AddRecord = async () => {
        await supabase.from('truck').insert([newRecord])
        setNewRecord(
            {
                model: '',
                tagline: '',
                content: '',
                image: ''
            }
        )
        window.location.reload() // refresh component display after adding record
    }

    // Delete Record
    const deleteRecord = async (id) => {
        await supabase.from('truck').delete().eq('id', id)
        window.location.reload() // refresh component display after adding record
    }

    // Update or Edit Record functions

    // setting state variable for record editing
    const startEditing = (model) => {
        setEditRecord(model)
    }

    // Save edited record
    const saveEdit = async (id) =>
    {
        await supabase.from('truck').update(editRecord).eq('id', id)
        setEditRecord(null) // clear the state after saving
        window.location.reload()
    }
    
    return(
        <div>
            <h1>Admin Panel</h1>
            <ul>
                {
                    models.map(
                        (model) => (
                            
                            <li key={model.id}>
                                {
                                    editRecord && editRecord.id == model.id ? (
                                        // Edit Record form
                                        <div>
                                            <input value={editRecord.model} onChange={(e)=>setEditRecord({...editRecord, model: e.target.value})} />
                                            <input value={editRecord.tagline} onChange={(e)=>setEditRecord({...editRecord, tagline: e.target.value})} />
                                            <input value={editRecord.content} onChange={(e)=>setEditRecord({...editRecord, content: e.target.value})} />
                                            <input value={editRecord.image} onChange={(e)=>setEditRecord({...editRecord, image: e.target.value})} />
                                            <button onClick={()=>saveEdit(model.id)}>Save</button>
                                            <button onClick={()=>setEditRecord(null)}>Cancel</button>
                                        </div>

                                    ) : (
                                    
                                    <div>
                                        <p>{model.model}</p>
                                        <button onClick={()=>startEditing(model)}>Edit</button>
                                        <button onClick={()=>deleteRecord(model.id)}>Delete</button>
                                    </div>
                                    )
                                }
                            </li>
                        )
                    )
                }
            </ul>
            <h2>Add a new Record</h2>
            <input value={newRecord.model} onChange={(e)=>setNewRecord({...newRecord, model: e.target.value})} placeholder="Model" />
            <input value={newRecord.tagline} onChange={(e)=>setNewRecord({...newRecord, tagline: e.target.value})} placeholder="Tagline" />
            <input value={newRecord.content} onChange={(e)=>setNewRecord({...newRecord, content: e.target.value})} placeholder="Content" />
            <input value={newRecord.image} onChange={(e)=>setNewRecord({...newRecord, image: e.target.value})} placeholder="Image" />
            <button onClick={AddRecord}>Add Record</button>
        </div>
    )
}