---
layout: default
title: "Chronik"
permalink: /chronik/
scripts:
  - /assets/js/chronik.js
---

 
<h2>Vereinschronik</h2>

<select id="year-dropdown" class="year-dropdown">

[//]: # (<option value="">Jahr auswählen</option>)
[//]: # (</select>)

<div class="chronik-wrapper">
    <!-- Chronik-Inhalt -->
    <div class="timeline-container">
        <ul id="timeline" data-chronik-version="{{ site.time | date: '%s' }}"></ul>
    </div>

    <!-- Fixierte Jahr-Navigation direkt neben den Chronik-Texten --> 
    <div id="year-nav-container">
        <div id="year-nav" class="year-nav">
            <div class="year-column" id="year-column-left"></div>
            <div class="year-column" id="year-column-right"></div>
        </div>
    </div>
</div>


