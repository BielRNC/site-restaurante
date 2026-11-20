package com.bielrnc.site_restaurante;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @Value("${restaurante.nome}") private String nome;
    @Value("${restaurante.slogan}") private String slogan;
    @Value("${restaurante.whatsapp}") private String whatsapp;
    @Value("${restaurante.telefone}") private String telefone;
    @Value("${restaurante.endereco}") private String endereco;
    @Value("${restaurante.horario-semana}") private String horarioSemana;
    @Value("${restaurante.horario-fim}") private String horarioFim;

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("nome", nome);
        model.addAttribute("slogan", slogan);
        model.addAttribute("whatsapp", whatsapp);
        model.addAttribute("telefone", telefone);
        model.addAttribute("endereco", endereco);
        model.addAttribute("horarioSemana", horarioSemana);
        model.addAttribute("horarioFim", horarioFim);
        return "index";
    }
}