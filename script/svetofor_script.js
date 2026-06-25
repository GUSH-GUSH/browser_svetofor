window.onload = function(){
   
    // SETUP
   
    let states = { "red": 1, "red_and_yellow":2, "green":3, "green_blinking": 4, "yellow": 5, "yellow_blinking":6, "off":7 };
    let color = { "red": 1, "yellow": 2, "green":3 };
    let state_changing = false;
    let current_state = states.off;

    let lights = document.querySelectorAll("#svetofor .svetofor__light");

    let red_light = lights[0];
    let yellow_light = lights[1];
    let green_light = lights[2];

    let red_button = document.querySelector("#red_button")    
    let yellow_button = document.querySelector("#yellow_button")    
    let green_buton = document.querySelector("#green_button")    

    red_button.onclick = function (){ setColor(color.red); }//only_light(red_light); };
    yellow_button.onclick = function(){ setColor(color.yellow); }//only_light(yellow_light); };
    green_buton.onclick = function(){ setColor(color.green); }//only_light(green_light); };


    all_lights_off();

    // STATE LOGIC
    
    function set_state(state){
        clear_states()
        switch (state){
            case states.red: only_light(red_light); break;
            case states.yellow: only_light(yellow_light); break;
            case states.green: light_on(green_light); break;
            case states.red_and_yellow: light_on(red_light); light_on(yellow_light); break;
            case states.green_blinking: green_blinking_on(); break;
            case states.yellow_blinking: yellow_blinking_on(); break;
        }
        current_state = state
    }


    function setColor(newcolor){
        if(state_changing == false){
            switch(current_state){
            case states.off: { // WORKING
                console.log("State off!");
                switch(newcolor){
                    case color.red: console.log("Set Red!"); set_state(states.red); break;
                    case color.yellow: console.log("Set Yellow!"); set_state(states.yellow_blinking); break;
                    case color.green: console.log("Set Green!"); set_state(states.green); break;
                }
                break;
            }
            case states.red: { // WORKING
                    console.log("State red!");
                    
                    switch(newcolor){
                        case color.yellow: console.log("Set Yellow!"); set_state(states.yellow_blinking); break;
                        case color.green: console.log("Set Green!"); state_changing = true; set_state(states.red_and_yellow); setTimeout(() => { set_state(states.green); state_changing = false}, 1500); break; //ok
                    }
                    break;
                }
            case states.green: { // WORKING
                console.log("State green!");
                
                if(newcolor != color.green)
                    set_state(states.green_blinking); 

                switch(newcolor){
                    case color.red: console.log("Set Red!"); state_changing = true; setTimeout(()=>{ set_state(states.yellow); setTimeout(()=>{ set_state(states.red); state_changing = false;}, 2000)}, 3000); break; //ok
                    case color.yellow: console.log("Set Yellow!"); state_changing = true; setTimeout(()=>{set_state(states.yellow_blinking); state_changing = false;}, 3000); break;
                }
                break;
            }
            case states.yellow_blinking: {
                    console.log("State yellow!");
                    
                    switch(newcolor){
                        case color.red: console.log("Set Red!"); set_state(states.red); break;
                        case color.green: console.log("Set Green!"); set_state(states.green); break;
                    }
                    break;
                }
            default: console.log("undefined state")
            }

        }else console.log("state changing")
    };

    function clear_states(){
        switch (current_state){
            case states.red:
            case states.yellow:
            case states.green:
            case states.red_and_yellow: all_lights_off(); break;
            case states.green_blinking: green_blinking_off(); break;
            case states.yellow_blinking: yellow_blinking_off(); break;
        }      
        all_lights_off();
        current_state = states.off;
    }



    // BLINKING

    // - Yellow

    function yellow_blinking_on(){
        clear_states();
        current_state = states.yellow_blinking;
        
        yellow_blink();
        blinkinginteval = setInterval(yellow_blink, 1000);
    }

    function yellow_blinking_off() { clearInterval(blinkinginteval); }

    function yellow_blink(){
        only_light(yellow_light);
        setTimeout(function(){ light_off(yellow_light); }, 500);
    }

    // - Green

    function green_blinking_on(){
        clear_states();
        current_state = states.green_blinling;
        
        green_blink();
        blinkinginteval = setInterval(green_blink, 1000);
    }

    function green_blinking_off(){ clearInterval(blinkinginteval); }

    function green_blink(){
        only_light(green_light);
        setTimeout(function(){ light_off(green_light); }, 500);
    }



    // LIGHT ON|OFF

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

    function all_lights_off(){
        light_off(red_light)   
        light_off(yellow_light)   
        light_off(green_light)   
    }

    setInterval(()=> {console.log(current_state);},200);
};