import { useParams } from "react-router-dom";

const EditRecipe = () => {
    const { id } = useParams<{ id: string}>();

    return(
        <main className="page">
            <h1>Edit Recipe</h1>
            <p>You are editing recipe ID: {id}</p>
            <p>The editing form will be added in the CRUD stage.</p>
        </main>
    );
};

export default EditRecipe;