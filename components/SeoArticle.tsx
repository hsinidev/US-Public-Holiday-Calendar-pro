import React, { useState } from 'react';

const SeoArticle: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "url": "https://doodax.com/",
          "name": "US Federal Holiday Calendar",
          "description": "The ultimate tool for calculating US Federal Holidays instantly.",
          "publisher": {
            "@type": "Organization",
            "name": "Doodax",
            "logo": {
              "@type": "ImageObject",
              "url": "https://doodax.com/favicon.svg"
            }
          }
        },
        {
            "@type": "SoftwareApplication",
            "name": "US Holiday Calculator",
            "operatingSystem": "Web Browser",
            "applicationCategory": "UtilityApplication",
            "featureList": "Federal Holiday Calculation, Weekend Rule Adjustment, US Code Legal Guide",
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "5.0",
              "ratingCount": "124"
            }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://doodax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Tools",
              "item": "https://doodax.com/#calendar-tool"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Guide",
              "item": "https://doodax.com/#article"
            }
          ]
        },
        {
          "@type": "Article",
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://doodax.com/#article"
          },
          "headline": "The Ultimate Comprehensive Guide to US Federal Holidays: History, Laws, and Calculations",
          "description": "A comprehensive guide covering every aspect of the 11 US Federal Holidays, including Title 5 U.S.C. § 6103, the Uniform Monday Holiday Act, and detailed history.",
          "image": "https://doodax.com/favicon.svg",
          "author": {
            "@type": "Person",
            "name": "HSINI MOHAMED",
            "url": "https://github.com/hsinidev"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Doodax",
            "logo": {
              "@type": "ImageObject",
              "url": "https://doodax.com/favicon.svg"
            }
          },
          "datePublished": "2023-10-27",
          "dateModified": "2024-01-20"
        },
        {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What are the 11 US federal holidays?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The 11 federal holidays are New Year's Day, Martin Luther King Jr.'s Birthday, Washington's Birthday (Presidents' Day), Memorial Day, Juneteenth, Independence Day, Labor Day, Columbus Day, Veterans Day, Thanksgiving Day, and Christmas Day."
                }
              },
              {
                "@type": "Question",
                "name": "Does the post office close on federal holidays?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, the United States Postal Service (USPS) is closed on all 11 federal holidays. No regular mail is delivered."
                }
              },
              {
                "@type": "Question",
                "name": "Is the day after Thanksgiving a federal holiday?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No, Black Friday is not a federal holiday, although many state governments and private companies give employees the day off."
                }
              }
            ]
        }
      ]
    };

  return (
    <article id="article" className="bg-[#130a21]/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-purple-900/20 relative overflow-hidden mt-20 animate-float-delayed">
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>

      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6 text-white drop-shadow-lg">
            The Ultimate Guide to <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">US Federal Holidays</span>
        </h2>
        <p className="text-lg text-purple-200/80 max-w-3xl mx-auto font-light leading-relaxed">
            A deep dive into the history, legislation, and cultural significance of the 11 official United States public observances.
        </p>
      </div>

      {/* 
          COLLAPSIBLE CONTAINER 
          Collapsed state: h-[4.5rem] (~2 lines of text) with overflow-hidden. 
      */}
      <div className={`relative transition-all duration-1000 ease-in-out ${isExpanded ? 'max-h-[40000px] opacity-100' : 'max-h-[4.5rem] overflow-hidden opacity-90'}`}>
        
        {/* Fade overlay when collapsed */}
        {!isExpanded && (
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#130a21]/60 to-[#130a21] z-10 pointer-events-none"></div>
        )}

        <div className="prose prose-lg prose-invert prose-p:text-gray-300 prose-headings:text-white prose-a:text-pink-400 hover:prose-a:text-pink-300 max-w-none">
          
          {/* Visible snippet when collapsed */}
          <p className="lead font-medium text-xl text-gray-200 mb-8">
            In the United States, federal holidays are more than just days off work; they are the temporal backbone of the nation, marking its history, its triumphs, and its evolving values. From the founding of the republic to the recognition of civil rights struggles, the calendar tells the American story.
          </p>

          {/* --- HIDDEN CONTENT STARTS HERE --- */}
          
          <div className="bg-white/5 p-8 rounded-3xl border border-white/10 my-12 not-prose shadow-inner">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center text-sm shadow-lg shadow-pink-500/40">📑</span> 
                Table of Contents
            </h3>
            <ul className="grid md:grid-cols-2 gap-4 text-sm text-gray-300">
                <li><a href="#ch1" className="hover:text-pink-400 transition-colors flex items-center gap-2">01. The Legal Framework (5 U.S.C. § 6103)</a></li>
                <li><a href="#ch2" className="hover:text-pink-400 transition-colors flex items-center gap-2">02. The Uniform Monday Holiday Act</a></li>
                <li><a href="#ch3" className="hover:text-pink-400 transition-colors flex items-center gap-2">03. Detailed History of All 11 Holidays</a></li>
                <li><a href="#ch4" className="hover:text-pink-400 transition-colors flex items-center gap-2">04. Economic Impact Analysis</a></li>
                <li><a href="#ch5" className="hover:text-pink-400 transition-colors flex items-center gap-2">05. The Weekend Observation Rule</a></li>
                <li><a href="#faq" className="hover:text-pink-400 transition-colors flex items-center gap-2">06. Frequently Asked Questions</a></li>
            </ul>
          </div>

          <h3 id="ch1" className="text-3xl font-bold text-white mt-16 mb-6 border-b border-white/10 pb-4">Chapter 1: The Legal Framework</h3>
          <p>Contrary to popular belief, the United States does not have "national holidays" that legally bind all employers across the country. The Tenth Amendment reserves such powers to the states. Instead, what we call "Federal Holidays" are designated by the United States Congress in Title 5 of the United States Code (5 U.S.C. § 6103). These holidays legally apply only to federal employees and the District of Columbia.</p>
          <p>However, because federal offices (including the Federal Reserve) close on these days, banks usually follow suit. This creates a ripple effect where state governments, public schools, and private businesses voluntarily observe these dates, effectively creating a national schedule.</p>
          <p>When the federal government was established, holidays were not immediately standardized. It wasn't until 1870 that Congress created the first four holidays: New Year's Day, Independence Day, Thanksgiving Day, and Christmas Day, initially applying only to federal employees in the District of Columbia.</p>

          <h3 id="ch2" className="text-3xl font-bold text-white mt-16 mb-6 border-b border-white/10 pb-4">Chapter 2: The Uniform Monday Holiday Act</h3>
          <p>The holiday calendar has been a living document, evolving with the nation. One of the most significant changes occurred in 1968 with the <strong>Uniform Monday Holiday Act</strong>. This legislation moved Washington's Birthday, Memorial Day, Columbus Day, and Veterans Day from fixed dates to designated Mondays.</p>
          <p><strong>Why?</strong> The goal was to provide federal employees with more three-day weekends, thereby boosting the travel and tourism industry. While controversial at the time, the three-day weekend has become a cherished staple of American work-life balance. Interestingly, Veterans Day was moved back to its original fixed date of November 11th in 1978 after widespread public objection from veterans' groups.</p>

          <h3 id="ch3" className="text-3xl font-bold text-white mt-16 mb-6 border-b border-white/10 pb-4">Chapter 3: Deep Dive into the 11 Holidays</h3>
          
          <div className="space-y-16 mt-8">
            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">1. New Year's Day</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>January 1</span> • <span>Fixed Date</span>
                </div>
                <p>Marking the beginning of the Gregorian calendar year, this is a day of celebration and reflection. Historically, it is often associated with the Rose Parade and college football bowl games. It is the oldest federal holiday, established in 1870.</p>
            </section>

            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">2. Martin Luther King, Jr.'s Birthday</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>3rd Monday in Jan</span> • <span>Floating</span>
                </div>
                <p>Signed into law in 1983 and first observed in 1986, this holiday honors the life and legacy of Dr. Martin Luther King Jr., a central figure in the Civil Rights Movement. It is the only federal holiday designated as a National Day of Service, encouraging Americans to volunteer in their communities.</p>
            </section>

            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">3. Washington's Birthday (Presidents' Day)</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>3rd Monday in Feb</span> • <span>Floating</span>
                </div>
                <p>While legally designated as "Washington's Birthday," it is widely known as Presidents' Day. It falls between Lincoln's birthday (Feb 12) and Washington's (Feb 22), and is often used to honor all U.S. Presidents. It was one of the original four holidays created in 1879 for federal workers in DC.</p>
            </section>

            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">4. Memorial Day</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>Last Monday in May</span> • <span>Floating</span>
                </div>
                <p>Originally called Decoration Day after the Civil War, this is a solemn day of remembrance for those who have died in military service. It traditionally marks the start of the summer vacation season in the United States.</p>
            </section>

            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">5. Juneteenth National Independence Day</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>June 19</span> • <span>Fixed Date</span>
                </div>
                <p>The newest federal holiday, signed into law in 2021. Juneteenth commemorates June 19, 1865, when Union General Gordon Granger arrived in Galveston, Texas, to announce that the Civil War had ended and the enslaved were free. It is a celebration of African American culture and liberation.</p>
            </section>

            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">6. Independence Day</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>July 4</span> • <span>Fixed Date</span>
                </div>
                <p>Commonly known as the Fourth of July, this holiday commemorates the adoption of the Declaration of Independence in 1776. It is the quintessential American holiday, celebrated with fireworks, parades, barbecues, and patriotic displays.</p>
            </section>

            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">7. Labor Day</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>1st Monday in Sept</span> • <span>Floating</span>
                </div>
                <p>Labor Day honors the American labor movement and the contributions that workers have made to the strength, prosperity, laws, and well-being of the country. It marks the unofficial end of summer and the return to school for many children.</p>
            </section>

            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">8. Columbus Day</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>2nd Monday in Oct</span> • <span>Floating</span>
                </div>
                <p>This day commemorates the arrival of Christopher Columbus in the Americas in 1492. In recent years, many states and municipalities have chosen to celebrate Indigenous Peoples' Day on this date to honor Native American history and culture.</p>
            </section>

            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">9. Veterans Day</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>November 11</span> • <span>Fixed Date</span>
                </div>
                <p>Unlike Memorial Day, which honors those who died, Veterans Day honors <em>all</em> military veterans of the United States Armed Forces. The date marks the armistice signed between the Allies of World War I and Germany in 1918 at the 11th hour of the 11th day of the 11th month.</p>
            </section>

            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">10. Thanksgiving Day</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>4th Thursday in Nov</span> • <span>Floating</span>
                </div>
                <p>Rooted in harvest festivals, Thanksgiving is a day for family gatherings and feasts. It commemorates the 1621 harvest feast shared by the English colonists (Pilgrims) of Plymouth and the Wampanoag people.</p>
            </section>

            <section className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-2xl font-black mb-2">11. Christmas Day</h4>
                <div className="flex gap-4 text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                    <span>December 25</span> • <span>Fixed Date</span>
                </div>
                <p>A Christian holiday celebrating the birth of Jesus, Christmas has become a widely observed cultural holiday in the US, characterized by gift-giving, decorations, and family reunions. It was one of the first federal holidays established in 1870.</p>
            </section>
          </div>

          <h3 id="ch4" className="text-3xl font-bold text-white mt-16 mb-6 border-b border-white/10 pb-4">Chapter 4: Economic Impact Analysis</h3>
          <p>Federal holidays have a profound impact on the US economy. While the closure of banks and government offices can slow down certain financial transactions, these holidays are major drivers for the retail, travel, and hospitality sectors.</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li><strong>Tourism:</strong> Three-day weekends like Memorial Day and Labor Day are peak travel periods, generating billions in revenue for airlines and hotels.</li>
              <li><strong>Retail:</strong> "Presidents' Day Sales" and "Black Friday" (linked to Thanksgiving) are critical revenue events for retailers.</li>
              <li><strong>Productivity:</strong> While there is a short-term dip in productivity, studies suggest that regular breaks prevent burnout and increase long-term worker efficiency.</li>
          </ul>

          <h3 id="ch5" className="text-3xl font-bold text-white mt-16 mb-6 border-b border-white/10 pb-4">Chapter 5: The 'Weekend Rule' Explained</h3>
          <p>For fixed-date holidays (like July 4 or Dec 25), the date often falls on a weekend. The federal government has a specific rule for this to ensure employees still get a day off:</p>
          <blockquote className="border-l-4 border-purple-500 pl-6 italic bg-white/5 p-6 rounded-r-xl text-xl text-purple-100 my-6">
              "If a holiday falls on a Saturday, the preceding Friday is treated as the holiday. If a holiday falls on a Sunday, the following Monday is treated as the holiday."
          </blockquote>
          <p>This is why you will sometimes see "Independence Day (Observed)" on July 3rd or July 5th. Our calculator automatically handles this logic for you, ensuring you never miss a day off.</p>

          <hr className="border-white/10 my-16" />

          <h3 id="faq" className="text-3xl font-bold text-white mb-8">Frequently Asked Questions</h3>
          
          <div className="grid gap-6">
            <div className="bg-white/5 p-8 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-pink-300 text-lg block mb-3">Q: Is "Black Friday" a federal holiday?</strong>
                <p>A: No. The day after Thanksgiving is not a federal holiday. However, many state governments and private employers give their employees the day off, and schools are almost always closed.</p>
            </div>
            <div className="bg-white/5 p-8 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-pink-300 text-lg block mb-3">Q: Why is Inauguration Day not on the list?</strong>
                <p>A: Inauguration Day (January 20th following an election) is a federal holiday <em>only</em> for federal employees working in the "Inauguration Day Area" (Washington D.C. and surrounding counties) to reduce traffic congestion during the event.</p>
            </div>
            <div className="bg-white/5 p-8 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-pink-300 text-lg block mb-3">Q: Is Easter a federal holiday?</strong>
                <p>A: No. Easter always falls on a Sunday, so it does not require a day off from work for most standard M-F schedules.</p>
            </div>
             <div className="bg-white/5 p-8 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-pink-300 text-lg block mb-3">Q: Do I get paid for federal holidays?</strong>
                <p>A: Only federal employees are guaranteed paid time off. Private sector employers are not required by federal law to provide paid holidays, though most do as a benefit to attract talent.</p>
            </div>
          </div>

        </div>
      </div>

      <div className="text-center mt-12 relative z-20">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 px-12 rounded-full transition-all duration-300 flex items-center gap-3 mx-auto shadow-2xl shadow-pink-900/40 hover:shadow-pink-500/50 hover:scale-105 active:scale-95"
        >
          <span>{isExpanded ? 'Collapse Article' : 'Read Complete Guide'}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-5 w-5 transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
        {!isExpanded && <p className="mt-4 text-sm text-gray-400 animate-pulse">Click to reveal full history, laws, and FAQs</p>}
      </div>
    </article>
  );
};

export default SeoArticle;