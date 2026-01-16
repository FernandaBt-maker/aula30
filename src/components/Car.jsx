function Car(props) {

return (
<div>
    
<h2>I am a {props.brand[0]} {props.model[0]} {props.color[0]} do ano {props.year[0]}!</h2>
<h2>I am a {props.brand[1]} {props.model[1]} {props.color[1]} do ano {props.year[1]}!</h2>
</div>
); //Usando o atributo brand

}

export default Car;
