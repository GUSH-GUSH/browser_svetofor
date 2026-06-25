window.onload = function(){
    let lights = document.querySelectorAll("#svetofor .svetofor__light");

    let red_light = lights[0];
    let yellow_light = lights[1];
    let green_light = lights[2];

    all_lights_off();

    let red_button = document.querySelector("#red_button")    
    let yellow_button = document.querySelector("#yellow_button")    
    let green_buton = document.querySelector("#green_button")    
    
    function all_lights_off(){
        light_off(red_light)   
        light_off(yellow_light)   
        light_off(green_light)   
    }

    red_button.onclick = function (){ only_light(red_light); };
    yellow_button.onclick = function(){ only_light(yellow_light); };
    green_buton.onclick = function(){ only_light(green_light); };

    function light_on(light){
        light.classList.remove("off");    
    }

    function light_off(light){
        if(light.classList.contains("off"))
        return;
        else light.classList.add("off");    
    }

    function only_light(light){
        all_lights_off();
        light_on(light);
    }
};

