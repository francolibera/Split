promise: objeto q representa el resultado eventual de una operacion asincrona. Algo q arranca ahora pero va a terminar en un toque.
Es como cuando vas y haces un pedido en un restaurant, pedis y pagas, pero todavia no tenes la comida. Tiene 3 estados posibles, pending, fullfied y rejected.

const esperar = (ms:number) => new Promise((resolve) => setTimeOut(resolve, ms));

q hace await: solo se puede utilizar dentro de funciones async (asincronas), pausa la ejecucion de esa funcion hasta q la promesa se resulva, y extrae su valor limpio. Mientras espera el resto de la app sigue funcionando normalmente. En caso de tener q correr varios awaits de consultas independientes conviene correrlos en paralelo ya q sino el tiempo total de espera sera la suma de los await.
En paralelo= Promise.all([promise1, promise2]);

const nombreDeGrupo = async():Promise<string>=>{
const respuesta = await fetch("https/...");
const datos = await respuesta.json;

return datos.nombre;
}

TIPS DE GEMINI
El esquema mental en 3 pasos
Cada vez que tengas que escribir código asíncrono, seguí esta receta:

¿Adentro de mi función voy a llamar a algo que tarda (como fetch, AsyncStorage o un mock)? -> Le pongo async a la firma de mi función.

¿Quiero esperar el resultado de ese paso antes de ejecutar la línea siguiente? -> Le pongo await adelante de la llamada y guardo el resultado en una const.

¿Qué pasa si falla internet o el servidor tira error? -> Envuelvo los await en un bloque try { ... } catch (error) { ... } para manejar el error sin que explote la app.

componente: es un elemento de UI reutilizable, eN una funcion cuyo nombre empieza con mayuscula. Devuelve marcado (JSX)

function Saludo({nombre}){
return <h1> "Hola {nombre}, sos muy chadsito"</h1>;
}

q son las props: las props son las propiedades q un "padre" le puede mandar al "hijo", permitiendo q podamos reutilizar ese componente como queramos. Usando Ts debemos tipar esas props con una interface:

interface TarjetaGastoProps{
descripcion:string;
monto:number;
}

export function TarjetaGasto({descripcion, monto}: TarjetaGastoProps){
return (
<View>
<Text>{descripcion}</Text>
<Text>${monto}</Text>
</View>
);
}

<TarjetaGasto descripcion="Carbon" monto{4500}>
q hace useState: permite q al utilizarlo en una variable, al cambiar el estado de esta permita re-renderizar el componente permitiendo mostrar el valor nuevo.

type CatProps = {
name: string;
};

const Cat = (props: CatProps) => {
const [isHungry, setIsHungry] = useState(true);

return (
<View>
<Text>
I am {props.name}, and I am {isHungry ? 'hungry' : 'full'}!
</Text>
<Button
onPress={() => {
setIsHungry(false);
}}
disabled={!isHungry}
title={isHungry ? 'Give me some food, please!' : 'Thank you!'}
/>
</View>
);
};

const Cafe = () => {
return (
<>
<Cat name="Munkustrap" />
<Cat name="Spot" />
</>
);
};

cuando corre un useEffect: generalmente se utiliza cuando se necesita mantener sincronizado algun componente con un sistema externo, o cualquier pieza de codigo q no este controlada por React.

Corre dependiendo del array de dependencias q le pases, sin array corre despues de cada render (raro), con array vacio corre una unica vez, con alguna dependencia [id] corre al haber un cambio cada vez q la dependencia cambie un id por ejemplo
