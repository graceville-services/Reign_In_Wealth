<script setup lang="ts">
import { ArrowDown, ArrowUpRight, CalendarPlus, Mail, Sunrise } from 'lucide-vue-next'
import { site, copy, vipTopics, sessions, faqs, inquire } from '~/data/site'

const { conferenceVenue, conferenceHotelUrl, conferenceSchoolUrl } = useRuntimeConfig().public
useSeo({ title: site.title, description: site.description })
</script>

<template>
  <div>
    <ConferenceHero />

    <section id="experience" class="shell section split experience">
      <div class="photos">
        <img src="/2027/exp5.webp" width="1536" height="1024" alt="A moment of prayer at Reign in Wealth" loading="lazy">
        <img src="/2027/exp10.webp" width="1536" height="1024" alt="Guests in worship together" loading="lazy">
      </div>
      <div class="prose">
        <p class="eyebrow">The experience</p>
        <h2>Why <i>The Overtaking?</i></h2>
        <p class="lead">{{ copy.opening }}</p>
        <p>{{ copy.harvest }}</p>
        <p>{{ copy.welcome }}</p>
        <p>{{ copy.invitation }}</p>
        <div class="actions">
          <a class="btn" href="#weekend">See the Full Weekend <ArrowDown /></a>
          <a class="text-link" href="#vip">Explore VIP <ArrowDown /></a>
        </div>
      </div>
    </section>

    <WeekendAgenda />

    <section id="vip" class="shell section">
      <div class="split align-top">
        <div class="prose">
          <p class="eyebrow">Friday, December 10 · VIP for women</p>
          <h2>The <i>VIP</i> Experience</h2>
          <p class="lead">Four conversations. One woman. You.</p>
          <p>{{ copy.vip }}</p>
          <p>{{ copy.vipIntro }}</p>
          <p class="fine">Planned for 10 AM–2 PM. Final times and topics will be confirmed before registration.</p>
          <TopicList :topics="vipTopics" numbered />
          <NuxtLink class="text-link" to="/tickets#vip">Compare admission options <ArrowUpRight /></NuxtLink>
        </div>
        <AttendeeStories />
      </div>
    </section>

    <section id="prophetic-night" class="prayer inverse">
      <img src="/2027/1.webp" width="1536" height="1024" alt="Hands lifted in worship at Reign in Wealth" loading="lazy">
      <div class="shell section">
        <div class="prose">
          <p class="eyebrow">Friday, December 10 · 7–10 PM</p>
          <h2>Prophetic <i>Night</i></h2>
          <p class="lead">{{ copy.prayer }}</p>
          <p>{{ copy.prophecy }}</p>
          <p>{{ copy.prayerInvitation }}</p>
          <NuxtLink class="text-link" to="/tickets">View tickets <ArrowUpRight /></NuxtLink>
        </div>
      </div>
    </section>

    <div id="livfit" class="livfit">
      <div class="shell">
        <Sunrise :size="42" />
        <h3>Start Saturday with <i>LIVFIT</i></h3>
        <p>{{ copy.livfit }} We’ll share the start time here.</p>
      </div>
    </div>

    <section id="sessions" class="shell section split align-top">
      <div class="prose">
        <p class="eyebrow">Saturday, December 11 · 10 AM–4 PM</p>
        <h2>Who owns it?<br>Who builds it?<br><i>Who gets paid?</i></h2>
        <p>{{ copy.property }}</p>
        <p>{{ copy.saturday }}</p>
        <div class="actions">
          <DealExample />
          <NuxtLink class="text-link" to="/tickets">View tickets <ArrowUpRight /></NuxtLink>
        </div>
      </div>
      <div>
        <h3>Saturday’s planned sessions</h3>
        <TopicList :topics="sessions" numbered expanded />
      </div>
    </section>

    <section id="gala" class="section gala inverse">
      <div class="shell split">
        <div>
          <p class="eyebrow">Saturday evening · December 11</p>
          <h2>What will your wealth make <i>possible</i> for someone else?</h2>
        </div>
        <div class="prose">
          <h3>Reign in Wealth Fundraising Gala</h3>
          <p>{{ copy.mission }}</p>
          <p>{{ copy.gala }}</p>
          <div class="actions">
            <NuxtLink class="btn btn-gold" to="/tickets#gala">Gala Admission <ArrowUpRight /></NuxtLink>
            <a class="text-link" :href="conferenceSchoolUrl || inquire('Supporting the school project in Ghana')">
              {{ conferenceSchoolUrl ? 'Support the school' : 'Email about the school' }} <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>

    <section id="host" class="shell section split host">
      <img src="/images/kh.jpg" alt="Kimona Hanson, founder of Reign in Wealth Inc." width="1024" height="1536" loading="lazy">
      <div class="prose">
        <p class="eyebrow">Your host</p>
        <h2>Meet <i>Kimona Hanson</i></h2>
        <p class="lead">{{ copy.role }}</p>
        <p>{{ copy.story }}</p>
        <p>{{ copy.founder }}</p>
        <p>{{ copy.invitationFromHost }}</p>
        <NuxtLink class="text-link" to="/stories">See past moments <ArrowUpRight /></NuxtLink>
      </div>
    </section>

    <section id="support" class="partner">
      <div class="shell">
        <h3>Become a <i>Kingdom Partner</i></h3>
        <p>{{ copy.partnership }}</p>
        <a class="text-link" :href="inquire('Kingdom partnership information')">Request information <Mail /></a>
      </div>
    </section>

    <div class="shell section split align-top">
      <section id="travel" class="prose">
        <p class="eyebrow">Travel · United States</p>
        <h2>Plan <i>your visit</i></h2>
        <p>Whether you’re coming from Ghana, Canada, the Caribbean or right here in the United States, we’re delighted to welcome you.</p>
        <p v-if="conferenceVenue">{{ conferenceVenue }}</p>
        <p v-else>We’ll share the 2027 venue, nearby hotels and arrival details here. Please wait for the confirmed address before booking your trip.</p>
        <a v-if="conferenceHotelUrl" class="text-link" :href="conferenceHotelUrl">Hotel information <ArrowUpRight /></a>
        <p>Plan for a Friday morning arrival if you’re joining VIP. Prophetic Night begins at 7 PM.</p>
        <a class="text-link" href="/overtaking-2027.ics" download><CalendarPlus /> Save December 10–11, 2027</a>
      </section>
      <section id="faq">
        <h3>Frequently asked questions</h3>
        <TopicList :topics="faqs" />
        <a class="text-link" :href="inquire('A question about attending')">Ask the team <Mail /></a>
      </section>
    </div>

    <section class="closing section inverse">
      <div class="shell">
        <h2>What will you <i>build next?</i></h2>
        <p>{{ copy.closing }}</p>
        <NuxtLink class="btn btn-gold" to="/tickets">View Tickets <ArrowUpRight /></NuxtLink>
      </div>
    </section>
  </div>
</template>
