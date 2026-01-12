// Este es un componente tonto, porque su especialidad es renderizar los datos almacenados
// en un Estado del Padre.

function ListaNotas({allNotas}) {

    return (
        <div>
            <h1>Mis Notas</h1>
            {allNotas.map(nota => (
                <div key={nota.id}>
                    <p>ID: {nota.id}</p>
                    <p>Title: {nota.title}</p>
                    <p>Content: {nota.content}</p>
                </div>
            ))}
        </div>
    )
}

export default ListaNotas