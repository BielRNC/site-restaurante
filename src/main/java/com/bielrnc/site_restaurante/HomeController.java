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
    @Value("${restaurante.telefone-link}") private String telefoneLink;
    @Value("${restaurante.endereco}") private String endereco;
    @Value("${restaurante.mapa}") private String mapa;
    @Value("${restaurante.horario-almoco}") private String horarioAlmoco;
    @Value("${restaurante.horario-jantar}") private String horarioJantar;
    @Value("${restaurante.horario-fechado}") private String horarioFechado;

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("nome", nome);
        model.addAttribute("slogan", slogan);
        model.addAttribute("whatsapp", whatsapp);
        model.addAttribute("telefone", telefone);
        model.addAttribute("telefoneLink", telefoneLink);
        model.addAttribute("endereco", endereco);
        model.addAttribute("mapa", mapa);
        model.addAttribute("horarioAlmoco", horarioAlmoco);
        model.addAttribute("horarioJantar", horarioJantar);
        model.addAttribute("horarioFechado", horarioFechado);
        return "index";
    }
}