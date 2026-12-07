---
layout: default
title: "Training"
description: "Termine für Training des Vereins Hockey-Club Grün-Weiss TuS Mayen e.V. 1919  (U10, U12, U14) – Hallen- und Feldsaison."
permalink: /training/
og_image: /assets/images/og.jpg   
---


<script type="application/ld+json">
{
  "@context":"https://schema.org",
  "@type":"SportsOrganization",
  "name":"Hockey-Club Grün-Weiss TuS Mayen e.V. 1919",
  "url":"https://hockey-mayen.de/",
  "sport":["Field hockey","Indoor hockey"],
  "description":"Schnuppern in den Trainingszeiten für Kinder, Jugend und Erwachsene in Mayen (Sporthalle). In den Schulferien findet kein Training statt.",
  "location":[
    {
      "@type":"SportsActivityLocation",
      "name":"Sporthalle Albert-Schweitzer-Realschule",
      "address":{
        "@type":"PostalAddress",
        "streetAddress":"Joignystraße 5",
        "postalCode":"56727",
        "addressLocality":"Mayen",
        "addressCountry":"DE"
      },
      "openingHoursSpecification":[
        { "@type":"OpeningHoursSpecification", "dayOfWeek":"https://schema.org/Thursday", "opens":"16:15", "closes":"17:45", "description":"Mini/U8/U10 Kinder" },
        { "@type":"OpeningHoursSpecification", "dayOfWeek":"https://schema.org/Tuesday",  "opens":"16:30", "closes":"18:30", "description":"U10/U12 Mädels" },
        { "@type":"OpeningHoursSpecification", "dayOfWeek":"https://schema.org/Tuesday",  "opens":"18:00", "closes":"20:00", "description":"U14 Jungs" },
        { "@type":"OpeningHoursSpecification", "dayOfWeek":"https://schema.org/Tuesday",  "opens":"20:00", "closes":"21:30", "description":"Jugend & Erwachsene (Just For Fun)" }
      ]
    }
  ]
}
</script>



## Training

<aside class="training-notice" aria-labelledby="training-notice-title">
    <h3 id="training-notice-title">Hallentraining zum Jahreswechsel 2026/27</h3>
    <p>Wegen schulischer Nutzung steht uns die Sporthalle vom <strong><time datetime="2026-12-09">09.12.</time> bis einschließlich <time datetime="2026-12-18">18.12.2026</time></strong> nicht zur Verfügung. In dieser Zeit fällt das Hallentraining aus.</p>
    <ul>
        <li><strong>Dienstagsgruppen:</strong> Training ist noch am <strong><time datetime="2026-12-08">08.12.</time> und <time datetime="2026-12-22">22.12.2026</time></strong> möglich. Im neuen Jahr geht es am <strong><time datetime="2027-01-12">12.01.2027</time></strong> wieder los.</li>
        <li><strong>Donnerstagsgruppen:</strong> Dieses Jahr gibt es keine weiteren Hallentermine. Weiter geht es am <strong><time datetime="2027-01-14">14.01.2027</time></strong>.</li>
    </ul>
    <p>In den <strong>Weihnachtsferien vom <time datetime="2026-12-23">23.12.2026</time> bis <time datetime="2027-01-08">08.01.2027</time></strong> findet kein Training statt. Alle Termine gelten zu den gewohnten Trainingszeiten.</p>
</aside>

<div  data-aos="fade-up" data-aos-delay="200" >
<h3>Unsere Trainingszeiten</h3>

<div class="tiles-container">
    {% assign datumWechselHalleZuFeld = "2026-03-05" %}
    {% assign datumWechselFeldZuHalle = "2026-10-17" %}
    {% assign today = "now" | date: "%Y-%m-%d" %} 

    {% if today >= datumWechselHalleZuFeld and today < datumWechselFeldZuHalle %}
        {% assign istFeldsaison = true %}
    {% else %} 
        {% assign istFeldsaison = false %}
    {% endif %}

    {% for tile in site.data.training.tiles %}
    <div class="tile">
        <h3>{{ tile.title }}</h3>
 
        {% if tile.times %}
            {% for time in tile.times %}
                {% if time.location contains "Kunstrasenplatz" %}
                    <div class="training-time {% if istFeldsaison == false %}inactive{% endif %}">
                        🗓️<strong>{{ time.day }}, {{ time.time }}</strong> <br>
                        🏑{{ time.location }}
                    </div>
                {% elsif time.location contains "Sporthalle" %}
                    <div class="training-time {% if istFeldsaison == true %}inactive{% endif %}">
                        🗓️<strong>{{ time.day }}, {{ time.time }}</strong> <br>
                        🏑{{ time.location }}
                    </div>
                {% else %}
                    <div class="training-time">
                        🗓️<strong>{{ time.day }}, {{ time.time }}</strong> <br>
                        🏑{{ time.location }}
                    </div>
                {% endif %}
            {% endfor %}
        {% endif %}

        <em>{{ tile.trainer }}</em>
        <br/>
    </div>
    {% endfor %}
</div>
</div>

<div class="aligned-content">
    <div class="tile-single training-invite" data-aos="fade-up" data-aos-delay="200">
        <h3>🏑 Hockey ausprobieren?</h3>
        <p>Dein Kind möchte den Hockeysport kennenlernen – oder du selbst willst den Schläger schwingen?</p>
        <p>Ob jung oder alt, Anfänger oder Fortgeschrittene: Bei uns findet jeder das passende Training.</p>
        <div>✨ Komm einfach zu unseren Schnupper-Einheiten in der regulären Trainingszeit vorbei!</div>
        <div class="training-invite-note">📌 In den Schulferien findet kein Training statt.</div>
        <p>💬 Fragen zum Training? Schreib uns gerne.</p>
        <p class="training-invite-action"><a href="/kontakt/?recipient=jugendwart">🏑📩 Kontaktformular</a></p>
    </div>
</div>

<div class="aligned-content">
Auf dem Kunstrasenplatz sind wir in der warmen Jahreszeit, und in der kalten Jahreszeit - in der Sporthalle.

Hockey Schläger 🏑 in allen Größen stellen wir dir zum Schnupper-Training zur Verfügung.


</div>


