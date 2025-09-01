"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Menu, X, Star, Instagram, MessageCircle } from "lucide-react"

export default function ChaSecaBarrigaLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % 2)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  const testimonials = [
    {
      text: "Comecei a tomar e em menos de 3 dias já senti meu corpo mais leve e meu intestino funcionando bem!",
      name: "Mariana, 34 anos",
      time: "14:32",
    },
    {
      text: "Sempre tive prisão de ventre e esse chá realmente regulou meu intestino de maneira natural. Não fico mais sem!",
      name: "Daniele, 42 anos",
      time: "15:18",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-white/90"
        }`}
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* Desktop Logo */}
          <div className="hidden md:flex items-center">
            <img
              src="/Logo dourada.png"
              alt="Logo Instituto RB"
              className="w-12 h-12 object-contain"
            />
            <span className="ml-2 text-[#3A3534] font-semibold">Instituto RB</span>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-[#3A3534] hover:text-[#924A36] transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("beneficios")}
              className="text-[#3A3534] hover:text-[#924A36] transition-colors"
            >
              Benefícios
            </button>
            <button
              onClick={() => scrollToSection("instituto")}
              className="text-[#3A3534] hover:text-[#924A36] transition-colors"
            >
              Instituto
            </button>
            <button
              onClick={() => scrollToSection("depoimentos")}
              className="text-[#3A3534] hover:text-[#924A36] transition-colors"
            >
              Depoimentos
            </button>
            <button
              onClick={() => scrollToSection("oferta")}
              className="text-[#3A3534] hover:text-[#924A36] transition-colors"
            >
              Oferta
            </button>
          </nav>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="absolute top-full left-0 right-0 bg-white shadow-lg md:hidden">
              {/* Mobile Logo */}
              <div className="flex items-center justify-center py-4 border-b">
                <img
                  src="/Logo dourada.png"
                  alt="Logo Instituto RB"
                  className="w-10 h-10 object-contain"
                />
                <span className="ml-2 text-[#3A3534] font-semibold">Instituto RB</span>
              </div>
              <nav className="flex flex-col p-4 space-y-3">
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-[#3A3534] hover:text-[#924A36] transition-colors text-left"
                >
                  Início
                </button>
                <button
                  onClick={() => scrollToSection("beneficios")}
                  className="text-[#3A3534] hover:text-[#924A36] transition-colors text-left"
                >
                  Benefícios
                </button>
                <button
                  onClick={() => scrollToSection("instituto")}
                  className="text-[#3A3534] hover:text-[#924A36] transition-colors text-left"
                >
                  Instituto
                </button>
                <button
                  onClick={() => scrollToSection("depoimentos")}
                  className="text-[#3A3534] hover:text-[#924A36] transition-colors text-left"
                >
                  Depoimentos
                </button>
                <button
                  onClick={() => scrollToSection("oferta")}
                  className="text-[#3A3534] hover:text-[#924A36] transition-colors text-left"
                >
                  Oferta
                </button>
                <Button
                  onClick={() => window.open("#", "_blank")}
                  className="bg-[#924A36] hover:bg-[#C2A662] text-white px-4 py-2 text-sm font-semibold uppercase rounded-lg transition-all duration-300 mt-4"
                >
                  Quero meu agora
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="bg-[#E4D5C6] pt-20 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
              {/* Mobile Logo Above Title */}
              <div className="md:hidden flex items-center justify-center mb-6">
                <img
                  src="/Logo dourada.png"
                  alt="Logo Instituto RB"
                  className="w-16 h-16 object-contain"
                />
                <span className="ml-3 text-[#3A3534] font-semibold text-lg">Instituto RB</span>
              </div>

              <div className="inline-flex items-center bg-[#C2A662] text-white px-4 py-2 rounded-full mb-6">
                <Star className="w-4 h-4 mr-2" />
                <span className="text-sm font-semibold uppercase">Exclusivo Instituto RB</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-[#3A3534] mb-4 leading-tight">Chá Seca Barriga</h1>
              <p className="text-xl text-[#3A3534] mb-8 leading-relaxed">
                O segredo natural para acelerar seu metabolismo e conquistar a barriga dos seus sonhos
              </p>

              <Button
                className="bg-[#924A36] hover:bg-[#C2A662] text-white px-8 py-4 text-lg font-semibold uppercase rounded-lg transition-all duration-300 transform hover:scale-105"
                onClick={() => scrollToSection("oferta")}
              >
                QUERO O MEU AGORA
              </Button>
            </div>

            <div className="relative">
              <div className="relative">
                <img
                  src="/chá seca barriga.png"
                  alt="Xícara de chá Seca Barriga em ambiente aconchegante com vapor natural"
                  className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios Section */}
      <section id="beneficios" className="bg-white py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3A3534] mb-8">
              ✨ Por que o Chá Seca Barriga funciona?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="bg-white border-2 border-[#E4D5C6] hover:border-[#C2A662] transition-colors p-6 text-center">
              <CardContent className="p-0">
                <div className="text-5xl mb-4">🔥</div>
                <p className="text-[#3A3534] text-sm leading-relaxed">
                  <strong>Efeito termogênico:</strong> acelera o metabolismo e ajuda a queimar gordura.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-[#E4D5C6] hover:border-[#C2A662] transition-colors p-6 text-center">
              <CardContent className="p-0">
                <div className="text-5xl mb-4">💧</div>
                <p className="text-[#3A3534] text-sm leading-relaxed">
                  <strong>Ação diurética:</strong> reduz o inchaço e elimina retenção de líquidos.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-[#E4D5C6] hover:border-[#C2A662] transition-colors p-6 text-center">
              <CardContent className="p-0">
                <div className="text-5xl mb-4">🌱</div>
                <p className="text-[#3A3534] text-sm leading-relaxed">
                  <strong>Regulação intestinal:</strong> melhora o funcionamento do intestino naturalmente.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-[#E4D5C6] hover:border-[#C2A662] transition-colors p-6 text-center md:col-span-2 lg:col-span-1">
              <CardContent className="p-0">
                <div className="text-5xl mb-4">🩸</div>
                <p className="text-[#3A3534] text-sm leading-relaxed">
                  <strong>Auxilia no controle da glicemia:</strong> favorecendo mais energia e menos compulsão por
                  doces.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-[#E4D5C6] hover:border-[#C2A662] transition-colors p-6 text-center md:col-span-2 lg:col-span-2">
              <CardContent className="p-0">
                <div className="text-5xl mb-4">⚡</div>
                <p className="text-[#3A3534] text-sm leading-relaxed">
                  <strong>Mais disposição e leveza no dia a dia.</strong>
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button
              className="bg-[#C2A662] hover:bg-[#924A36] text-black hover:text-white px-8 py-3 font-semibold uppercase rounded-lg transition-all duration-300"
              onClick={() => scrollToSection("oferta")}
            >
              CONHECER MAIS BENEFÍCIOS
            </Button>
          </div>
        </div>
      </section>

      {/* Instituto RB Section */}
      <section id="instituto" className="bg-[#9B9088]/20 py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3A3534] mb-6">Instituto RB</h2>
              <p className="text-lg text-[#3A3534] mb-8 leading-relaxed">
                O Instituto RB apresenta sua primeira linha de produtos focados em bem-estar e qualidade de vida. Nosso
                chá foi desenvolvido para auxiliar no emagrecimento de forma natural, unindo tradição e pesquisa para
                resultados reais.
              </p>
            </div>
            <div className="relative">
              <div className="border-4 border-[#C2A662] rounded-lg overflow-hidden">
                <img
                  src="/fotoraquel1.jpeg"
                  alt="Equipe do Instituto RB"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section id="depoimentos" className="relative py-16 px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/fotoraquel2.jpeg')`,
          }}
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">💬 O que nossos clientes dizem</h2>
            <p className="text-lg text-white opacity-90">Resultados reais de pessoas reais</p>
          </div>

          <div className="bg-white/20 rounded-2xl p-6 max-w-2xl mx-auto min-h-[500px] relative overflow-hidden shadow-xl">
            {/* WhatsApp Header */}
            <div className="bg-[#075E54] text-white p-4 rounded-t-2xl -mx-6 -mt-6 mb-6 flex items-center shadow-lg">
              <div className="w-12 h-12 bg-[#C2A662] rounded-full flex items-center justify-center mr-3 shadow-md">
                <img
                  src="/Logo dourada.png"
                  alt="Logo Instituto RB"
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div>
                <div className="font-semibold text-lg">Instituto RB</div>
                <div className="text-xs opacity-75">Depoimentos dos clientes</div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="space-y-6 pb-4">
              {/* First testimonial - Green bubble (sent) */}
              <div
                className="flex justify-end transform transition-all duration-1000 ease-out"
                style={{
                  transform: currentTestimonial >= 0 ? "translateY(0)" : "translateY(20px)",
                  opacity: currentTestimonial >= 0 ? 1 : 0,
                  transitionDelay: "0ms",
                }}
              >
                <div className="bg-[#DCF8C6] rounded-2xl rounded-br-md p-4 max-w-xs shadow-md relative">
                  <div className="absolute bottom-0 right-0 w-0 h-0 border-l-8 border-l-[#DCF8C6] border-b-8 border-b-transparent transform translate-x-2"></div>
                  <p className="text-[#3A3534] text-sm leading-relaxed mb-2">"{testimonials[0].text}"</p>
                  <div className="flex justify-between items-center text-xs text-[#9B9088] mt-2">
                    <span className="font-semibold">{testimonials[0].name}</span>
                    <span>{testimonials[0].time}</span>
                  </div>
                  <div className="flex justify-end mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#C2A662] text-[#C2A662]" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Second testimonial - Gray bubble (received) */}
              <div
                className="flex justify-start transform transition-all duration-1000 ease-out"
                style={{
                  transform: currentTestimonial >= 1 ? "translateY(0)" : "translateY(20px)",
                  opacity: currentTestimonial >= 1 ? 1 : 0,
                  transitionDelay: "2000ms",
                }}
              >
                <div className="bg-white rounded-2xl rounded-bl-md p-4 max-w-xs shadow-md relative">
                  <div className="absolute bottom-0 left-0 w-0 h-0 border-r-8 border-r-white border-b-8 border-b-transparent transform -translate-x-2"></div>
                  <p className="text-[#3A3534] text-sm leading-relaxed mb-2">"{testimonials[1].text}"</p>
                  <div className="flex justify-between items-center text-xs text-[#9B9088] mt-2">
                    <span className="font-semibold">{testimonials[1].name}</span>
                    <span>{testimonials[1].time}</span>
                  </div>
                  <div className="flex justify-start mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#C2A662] text-[#C2A662]" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Typing indicator */}
              <div
                className={`flex justify-start transition-all duration-500 ${
                  currentTestimonial === testimonials.length - 1
                    ? "opacity-0 translate-y-4"
                    : "opacity-100 translate-y-0"
                }`}
              >
                <div className="bg-white rounded-2xl rounded-bl-md p-3 shadow-md relative">
                  <div className="absolute bottom-0 left-0 w-0 h-0 border-r-8 border-r-white border-b-8 border-b-transparent transform -translate-x-2"></div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-[#9B9088] rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-[#9B9088] rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-[#9B9088] rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Oferta Especial Section */}
      <section id="oferta" className="bg-[#924A36] py-16 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="text-white mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Oferta Especial de Lançamento</h2>
            <p className="text-xl mb-2">🔥 ÚLTIMAS UNIDADES DISPONÍVEIS 🔥</p>
            <p className="text-lg opacity-90">Aproveite o desconto exclusivo por tempo limitado</p>
          </div>

          <div className="bg-white/20 rounded-lg p-8 text-white border-2 border-[#C2A662] mb-12 max-w-2xl mx-auto">
            <div className="space-y-4 text-lg">
              <div className="flex items-center justify-center">
                <span className="text-2xl mr-2">✅</span>
                <span>Compre 3 e leve 4 pacotes (tratamento de 30 dias)</span>
              </div>
              <div className="flex items-center justify-center">
                <span className="text-2xl mr-2">✅</span>
                <span>Entrega rápida em todo o Brasil</span>
              </div>
              <div className="flex items-center justify-center">
                <span className="text-2xl mr-2">✅</span>
                <span>Garantia de satisfação</span>
              </div>
            </div>
          </div>

          <Button
            className="bg-white text-[#924A36] hover:bg-[#E4D5C6] border-2 border-[#C2A662] px-6 md:px-12 py-3 md:py-4 text-base md:text-xl font-bold uppercase rounded-lg transition-all duration-300 transform hover:scale-105 w-full max-w-sm md:max-w-none md:w-auto"
            onClick={() => window.open("#", "_blank")}
          >
            GARANTIR MINHA OFERTA AGORA
          </Button>
        </div>
      </section>

      {/* Fechamento Section */}
      <section className="bg-white py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8">
            <img
              src="/antesedepois.jpeg"
              alt="Mulher saudável e relaxada representando bem-estar"
              className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8"
            />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-[#3A3534] mb-6">Comece hoje sua transformação</h2>
          <p className="text-xl text-[#9B9088] mb-8 leading-relaxed">
            Não deixe mais um dia passar sem dar o primeiro passo rumo ao corpo que você sempre sonhou. O Chá Seca
            Barriga está aqui para te ajudar nessa jornada.
          </p>

          <Button
            className="bg-[#924A36] hover:bg-[#C2A662] text-white px-6 md:px-12 py-3 md:py-4 text-base md:text-xl font-bold uppercase rounded-lg transition-all duration-300 transform hover:scale-105 w-full max-w-sm md:max-w-none md:w-auto"
            onClick={() => window.open("#", "_blank")}
          >
            COMEÇAR MINHA TRANSFORMAÇÃO
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#E4D5C6] py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <img
                src="/Logo dourada.png"
                alt="Logo Instituto RB"
                className="w-8 h-8 object-contain mr-2"
              />
              <span className="text-[#3A3534] text-sm">Instituto RB</span>
            </div>

            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <button
                onClick={() => window.open("https://wa.me/5511915862536", "_blank")}
                className="flex items-center space-x-2 text-[#3A3534] hover:text-[#924A36] transition-colors p-2 rounded-lg hover:bg-white/50"
              >
                <MessageCircle size={24} />
                <span className="text-sm font-medium">WhatsApp</span>
              </button>
              <button
                onClick={() => window.open("https://www.instagram.com/nutri.raquelbasso?igsh=MW4yM3EybTk1MjNnNw==", "_blank")}
                className="flex items-center space-x-2 text-[#3A3534] hover:text-[#924A36] transition-colors p-2 rounded-lg hover:bg-white/50"
              >
                <Instagram size={24} />
                <span className="text-sm font-medium">Instagram</span>
              </button>
            </div>

            <div className="text-center md:text-right">
              <p className="text-xs text-[#9B9088]">Desenvolvido por PMA.TI</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
