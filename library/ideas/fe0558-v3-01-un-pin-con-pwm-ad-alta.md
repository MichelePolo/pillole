---
id: fe0558-v3-01-un-pin-con-pwm-ad-alta
lang: it
kind: metodo
topics:
  - tecnologia
  - fisica
subtopics:
  - infrastrutture
  - termodinamica
source:
  id: fe055818bb71
  lang: en
  title: Playing audio files in a Pi Pico without a DAC
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/143
anchor: use a square wave with a very high frequency, but with a different duty cycle for the different voltages
anchor_check: exact
quiz:
  q: Perché variare il duty cycle di un'onda quadra veloce permette di ottenere tensioni intermedie?
  a: Perché la tensione media del segnale dipende dalla quota di tempo in cui il pin resta alto rispetto al tempo in cui resta basso.
warnings:
  - titolo di 12 parole (avviso oltre 10)
image_subjects:
  - en:Raspberry Pi Pico
  - it:Modulazione di larghezza di impulso
deep: "Un pin digitale ha due soli stati, e questo sembra un limite per generare un segnale analogico. Cambiando molto velocemente la quota di tempo in cui il pin resta alto, la media della tensione assume valori intermedi. Ogni campione diventa così un livello diverso, e la sequenza di medie ricostruisce una forma d'onda complessa. Il trucco sfrutta proprio la rapidità: senza un convertitore dedicato, la frequenza alta compensa la povertà dei livelli."
deep_from: idea
image:
  key: 2eb94548367e2265b39909b4.webp
  w: 800
  h: 478
  credit: SimonWaldherr
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Raspberry_Pi_1,_Pi_5,_Pi_400,_Pico_and_Zero_2_(cropped).jpg
  article: en:Raspberry Pi
  subject: Modelli di Raspberry Pi
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-21T09:56:48.084Z
---

# Un pin con PWM ad alta frequenza simula più livelli di tensione

Un pin del microcontrollore può produrre solo due livelli, alto o basso. Se si usa un'onda quadra a frequenza molto alta e si varia il duty cycle, cioè la quota di tempo in cui il pin resta alto, la tensione media cambia campione per campione. ==Così un solo pin può approssimare una forma d'onda complessa senza un DAC.== Più tempo passa alto, più alta è la media, e la sequenza di medie ricostruisce il segnale desiderato.
