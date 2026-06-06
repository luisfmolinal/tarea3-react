import { useContext } from "react";
import { DataContext } from "../context/DataContext";

function Factor() {
    const { factor, setFactor } = useContext(DataContext);

    return (
        <div>
            <label>Multiplicador:</label>
            <input
                type="number"
                value={factor}
                onChange={(e) => setFactor(Number(e.target.value))}
            />
        </div>
    );
}
export default Factor;