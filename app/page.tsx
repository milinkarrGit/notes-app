"use client"
import { useState ,  useEffect} from "react"
export default function Home(){
    const [notes , setNotes] = useState<string[]>([])
    const [nouvelleNote , setNouvelleNote] = useState("")

    useEffect(() => {
        const noteEnregistrees = localStorage.getItem("notes")
        if(noteEnregistrees){
            setNotes(JSON.parse(noteEnregistrees))
        }
    } , [])

    useEffect(() =>{
        localStorage.setItem("notes", JSON.stringify(notes))
    }, [notes])

    function ajouterNote(){
        if(nouvelleNote == "")
            return
        setNotes([...notes , nouvelleNote])

        setNouvelleNote("")
        
    }

    function supprimerNotes(index: number){
        const nouvellleListe = notes.filter((note , i) => i!==index)
        setNotes(nouvellleListe)
    }

    

    return(
        <main style={{
            backgroundColor: "black",
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "40px"
        }}>

            <h1 style={{ color: "white", marginBottom: "24px"}}>
                Mes Notes
            </h1>

            <div style={{ display: "flex", gap:"8px", marginBottom: "32px"}}>
                <textarea
                value={nouvelleNote}
                placeholder="Ecrire une note...."
                onChange={(e)=> setNouvelleNote(e.target.value)}
                rows={3}
                style={{
                    width: "300px",
                    padding: "12px",
                    borderRadius: "8px",
                    border: "none",
                    fontSize: "14px"
                }}
                />

                <button onClick={ajouterNote}
                 style={{
                    backgroundColor: "white",
                    color: "black",
                    padding: "12px 20px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold"

                }}>
                    Ajouter
                </button>
            </div>

            {notes.length === 0 && (
                <p style={{ color: "#666"}}>Aucune note pour le moment </p>
            )}

                {notes.map((note , index) => (
                    <div key={index} style={{
                        backgroundColor: "#f5f014",
                        padding: "16px",
                        borderRadius: "8px",
                        marginBottom: "12px",
                        width: "340px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start"
                    }}>
                    <p style={{color: "black", maxWidth: "260px"}}>{note}</p>
                    
                    <button onClick={() => supprimerNotes(index)}
                    style={{
                        backgroundColor: "red",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        padding: "4px 8px",
                        cursor: "pointer"
                    }}>
                        X
                    </button>
               
                    </div>
                ))}
        </main>
    )
}
