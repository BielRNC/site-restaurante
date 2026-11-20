package com.bielrnc.site_restaurante;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("nomeRestaurante", "Sabor da Casa");
        return "index";
    }
}