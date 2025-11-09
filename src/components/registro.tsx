import React, { use, useState } from "react";

export default function Registro() {
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mensaje, setMensaje] = useState<string | null>(null);

    const validarNombre = nombre.trim().length >= 3;
    const validarEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validarPassword = /^(?=.*[A-Z])(?=.*\d).{6,}$/.test(password);
    const formularioValido = validarNombre && validarEmail && validarPassword;

    const handleSubmit = (e: React.FormEvent) =>{
        e.preventDefault();
        if(formularioValido){
            setMensaje(`¡Registro exitoso! ¡Bienvenido, ${nombre}!`);
            setNombre('');
            setEmail('');
            setPassword('');
        }else{
            setMensaje('Por favor, completa los campos correctamente...');
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
            <form onSubmit={handleSubmit} className="bg-white rounded shadow-md pt-6 px-8 pb-8 w-full max-w-md transition hover:shadow-xl">
                <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">Registro de Usuario</h2>
                <div className="mb-4">
                    <label className="text-gray-500 font-bold mb-2 block">Nombre de Usuario</label>
                    <input type="text" value={nombre} onChange={e => setNombre(e.target.value)} className={`{shadow appearance-none border rounded w-full py-2 px-3 text-gray-500 leading-tight focus:outline-none focus:shadow-outline ${
                        !validarNombre && nombre ? 'border-red-600' : ''
                    }}`} placeholder="username"/>
                    {!validarNombre && nombre && (
                        <p className="text-red-600 text-xs mt-1">Debe tener minimo 3 caracteres.</p>
                    )}
                </div>
                <div className="mb-4">
                    <label className="text-gray-500 font-bold mb-2 block">Correo Electronico</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} className={`{shadow appearance-none border rounded w-full py-2 px-3 text-gray-500 leading-tight focus:outline-none focus:shadow-outline ${
                        !validarEmail && email ? 'border-red-600' : ''
                    }}`} placeholder="example@gmail.com"/>
                    {!validarEmail && email && (
                        <p className="text-red-600 text-xs mt-1">Formato de correo incorrecto.</p>
                    )}
                </div>
                <div className="mb-6">
                    <label className="text-gray-500 font-bold mb-2 block">Contraseña</label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} className={`{shadow appearance-none border rounded w-full py-2 px-3 text-gray-500 leading-tight focus:outline-none focus:shadow-outline ${
                        !validarPassword && password ? 'border-red-600' : ''
                    }}`} placeholder="password"/>
                    {!validarPassword && password && (
                        <p className="text-red-600 text-xs mt-1">Minimo 6 caracteres, una mayuscula y un numero.</p>
                    )}
                </div>

                <button type="submit" disabled={!formularioValido} className={`w-full py-2 px-4 font-bold rounded focus:outline-none focus:shadow-outline ${
                    formularioValido
                    ? 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`} >Registrar</button>
                {mensaje && (
                    <div className={`p-3 mt-4 rounded text-center font-semibold text-sm ${
                        mensaje.includes('exitoso')
                        ? 'bg-green-100 text-green-700 border border-green-400'
                        : 'bg-red-100 text-red-700 border border-red-400'
                    }`}>
                        {mensaje}
                    </div>
                )}
            </form>
        </div>
    )
}