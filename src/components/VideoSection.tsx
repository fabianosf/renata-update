import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, MessageCircle, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";

const VideoSection = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      "Olá! Vi seu vídeo de apresentação e quero agendar uma consulta!"
    );
    window.open(
      `https://wa.me/${siteConfig.contact.whatsapp}?text=${message}`,
      "_blank"
    );
  };

  const benefits = [
    "Conheça minha abordagem integrativa",
    "Entenda como funciona o processo",
    "Veja depoimentos de pacientes reais",
    "Descubra se o método é para você"
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Video Placeholder */}
          <div className="animate-fade-in">
            <Card className="overflow-hidden shadow-elevated border-2 border-primary/20">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group cursor-pointer hover:from-primary/30 hover:to-primary/10 transition-smooth">
                  {/* Placeholder para vídeo */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow group-hover:scale-110 transition-smooth">
                        <Play className="h-10 w-10 text-primary-foreground ml-1" />
                      </div>
                      <p className="text-lg font-semibold text-foreground mb-1">
                        Conheça Minha História
                      </p>
                      <p className="text-sm text-muted-foreground">
                        3 minutos que podem mudar sua vida
                      </p>
                    </div>
                  </div>

                  {/* Instruções para adicionar vídeo real */}
                  <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-sm p-3 rounded-lg text-xs text-muted-foreground">
                    💡 <strong>Para desenvolvedores:</strong> Substitua este placeholder por um iframe do YouTube/Vimeo ou tag &lt;video&gt; com seu vídeo de apresentação
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats abaixo do vídeo */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-background p-4 rounded-xl shadow-subtle text-center border border-border">
                <p className="text-2xl font-bold text-primary mb-1">2000+</p>
                <p className="text-xs text-muted-foreground">Pacientes</p>
              </div>
              <div className="bg-background p-4 rounded-xl shadow-subtle text-center border border-border">
                <p className="text-2xl font-bold text-primary mb-1">98%</p>
                <p className="text-xs text-muted-foreground">Satisfação</p>
              </div>
              <div className="bg-background p-4 rounded-xl shadow-subtle text-center border border-border">
                <p className="text-2xl font-bold text-primary mb-1">8+</p>
                <p className="text-xs text-muted-foreground">Anos</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
              <Play className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Assista ao Vídeo
              </span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Por Que Escolher a{" "}
              <span className="text-primary">Clínica Renata Bastos?</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Em poucos minutos, você vai entender como a integração de
              <strong className="text-foreground"> Nutrição Ortomolecular + Estética Avançada</strong> pode
              transformar não apenas seu corpo, mas sua relação com saúde e bem-estar.
            </p>

            <p className="text-base text-muted-foreground mb-8 leading-relaxed">
              Não é sobre dietas milagrosas ou procedimentos estéticos isolados.
              É sobre um cuidado completo, estratégico e humanizado — pensado para você.
            </p>

            {/* Benefits */}
            <div className="space-y-3 mb-8">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground/90">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="space-y-4">
              <Button
                size="lg"
                className="w-full sm:w-auto text-lg px-8 shadow-glow hover:shadow-elevated"
                onClick={handleWhatsAppClick}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Quero Agendar Minha Consulta
              </Button>

              <p className="text-sm text-muted-foreground">
                ⚡ <strong>Agenda limitada</strong> — Atendimento personalizado com vagas mensais
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
