export default function Inputs({name, position, setName, setPosition}) {
    return (
        <>
        <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Name" 
            className="border rounded-lg m-1 px-2 py-1 w-full"
        />

        <input 
            type="text" 
            value={position} 
            onChange={(e) => setPosition(e.target.value)}
            placeholder="Position (Center, PG, SG, PF, SF)" 
            className="border rounded-lg m-1 px-2 py-1 w-full"
        />
        </>
    );
}