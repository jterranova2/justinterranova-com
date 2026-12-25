var e=`
B737|Boeing 737-700|126-148|33.6|35.8|3010|2 CFM56-7B|1997
B738|Boeing 737-800|162-184|39.5|35.8|2935|2 CFM56-7B|1997
B739|Boeing 737-900 or 900ER|177-215|42.1|35.8||2 CFM56-7B|2000
B37M|Boeing 737 MAX 7|153-172|35.6|35.9||2 CFM LEAP-1B|2018
B38M|Boeing 737 MAX 8|160-210|39.5|35.9|3500|2 CFM LEAP-1B|2016
B39M|Boeing 737 MAX 9|175-220|42.1|35.9|3300|2 CFM LEAP-1B|2017
B3XM|Boeing 737 MAX 10|185-230|43.8|35.9|3100|2 CFM LEAP-1B|2021
B752|Boeing 757-200|200-239|47.3|38|3915|2 turbofans|1982
B753|Boeing 757-300|243-295|54.4|38|3400|2 turbofans|1998
B762|Boeing 767-200|181-255|48.5|47.6||2 turbofans|1981
B763|Boeing 767-300|218-269|54.9|47.6||2 turbofans|1986
B764|Boeing 767-400ER||61.4|51.9|5625|2 turbofans|1999
B772|Boeing 777-200 or 200ER|300-375|63.7|60.9||2 turbofans|1994
B77L|Boeing 777-200LR or 777F||63.7|64.8||2 GE90|2005
B77W|Boeing 777-300ER|350-425|73.9|64.8||2 GE90-115B|2003
B744|Boeing 747-400||70.7|64.4||4 turbofans|1988
B748|Boeing 747-8||76.3|68.4||4 GEnx-2B|2010
B788|Boeing 787-8 Dreamliner|200-275|56.7|60.1|8000|2 GEnx or Trent 1000|2009
B789|Boeing 787-9 Dreamliner|250-325|62.8|60.1|8300|2 GEnx or Trent 1000|2013
B78X|Boeing 787-10 Dreamliner|300-375|68.3|60.1|7500|2 GEnx or Trent 1000|2017
A319|Airbus A319|110-156|33.8|35.8|3750|2 CFM56 or V2500|1995
A320|Airbus A320|140-180|37.6|35.8|3350|2 CFM56 or V2500|1987
A321|Airbus A321|170-220|44.5|35.8|3200|2 CFM56 or V2500|1993
A20N|Airbus A320neo|150-194|37.6|35.8|3400|2 LEAP-1A or PW1100G|2014
A21N|Airbus A321neo|180-244|44.5|35.8|4000|2 LEAP-1A or PW1100G|2016
A332|Airbus A330-200|220-260|58.8|60.3||2 turbofans|1997
A333|Airbus A330-300|250-290|63.7|60.3|6350|2 turbofans|1992
A339|Airbus A330-900|287-303|63.7|64|7350|2 Trent 7000|2017
A343|Airbus A340-300|250-290|63.7|60.3||4 CFM56-5C|1991
A359|Airbus A350-900|332-352|66.8|64.8||2 Trent XWB|2013
A35K|Airbus A350-1000|375-400|73.8|64.8||2 Trent XWB|2016
A388|Airbus A380||72.7|79.8|8000|4 turbofans|2005
A306|Airbus A300-600||54.1|44.8||2 turbofans|1983
MD11|McDonnell Douglas MD-11|||||3 turbofans|1990
BCS1|Airbus A220-100|100-135|35|35.1|3600|2 PW1500G|2013
BCS3|Airbus A220-300|120-160|38.7|35.1|3400|2 PW1500G|2015
E170|Embraer 170|66-78|29.9|26||2 CF34-8E|2002
E75L|Embraer 175|76-88|31.7|28.7||2 CF34-8E|2003
E75S|Embraer 175|76-88|31.7|26||2 CF34-8E|2003
E190|Embraer 190|96-114|36.3|28.7|2450|2 CF34-10E|2004
E290|Embraer E190-E2|97-114|36.3|33.7||2 PW1900G|2016
E295|Embraer E195-E2|120-146|41.5|35.1|3000|2 PW1900G|2017
E145,E45X|Embraer ERJ-145|50|29.9|20||2 AE 3007|1995
CRJ2|Bombardier CRJ200|50|26.8|21.2||2 CF34-3|
CRJ7|Bombardier CRJ700 series||32.3|23.2||2 CF34-8C|1999
CRJ9|Bombardier CRJ900|76-90|36.2|24.9||2 CF34-8C|2001
DH8D|De Havilland Dash 8-400|82-90|32.8|28.4|1100|2 PW150A propellers|
C25B|Cessna Citation CJ3||15.6|16.3||2 FJ44-3A|2003
C56X|Cessna Citation Excel||16|||2 PW545|1996
C680|Cessna Citation Sovereign||19.4|||2 PW306|2002
C68A|Cessna Citation Latitude||19|22||2 PW306D|2014
C700|Cessna Citation Longitude||22.3|21||2 HTF7700L|2016
C750|Cessna Citation X|||||2 AE 3007C|1993
CL30|Bombardier Challenger 300||20.9|19.5||2 HTF7000|2001
CL35|Bombardier Challenger 350||20.9|21||2 HTF7350|2013
CL60|Bombardier Challenger 600 series||20.9|||2 turbofans|1978
GLEX|Bombardier Global Express series||30.3|28.7||2 BR710|1996
GL5T|Bombardier Global 5000 or 5500||29.5|28.7||2 BR710|2003
GL7T|Bombardier Global 7500||33.8|31.7||2 GE Passport|2016
GLF4|Gulfstream IV or G450|||23.7||2 Tay|1985
GLF5|Gulfstream V or G550||29.4|28.5||2 BR710|1995
GLF6|Gulfstream G650||30.4|30.4||2 BR725|2009
GA6C|Gulfstream G600||29.3|28.7|6600|2 PW815GA|2016
G280|Gulfstream G280||20.3|19.2|3600|2 HTF7250G|2009
F2TH|Dassault Falcon 2000||20.2|||2 turbofans|1993
F900|Dassault Falcon 900||20.2|||3 TFE731|1984
FA7X|Dassault Falcon 7X||23.4|26.2||3 PW307A|2005
E545|Embraer Legacy 450 or Praetor 500||19.7|||2 HTF7500E|2013
E55P|Embraer Phenom 300||15.6|15.9||2 PW535E|2008
SF50|Cirrus Vision Jet|7|9.4|11.8||1 FJ33|2008
PC12|Pilatus PC-12||14.4|16.3||1 PT6A propeller|1991
BE20|Beechcraft King Air 200 or 250||13.4|||2 PT6A propellers|1972
B350|Beechcraft King Air 350||14.2|17.7||2 PT6A propellers|
C172|Cessna 172|4|8.3|11||1 piston propeller|1955
C182|Cessna 182 Skylane|4|8.8|11||1 piston propeller|1955
BE36|Beechcraft Bonanza 36|6|8.4|10.2||1 piston propeller|
SR22|Cirrus SR22|4-5|7.9|11.7||1 piston propeller|
A139|AgustaWestland AW139|||13.8||2 PT6C|2001
AS50|Airbus AS350 or H125|||10.7||1 turbine|1974
EC35|Airbus EC135 or H135|||||2 turbines|1994
B407|Bell 407|7||10.7||1 turbine|1995
R44|Robinson R44|4||10.1||1 piston|1990
S76|Sikorsky S-76|||13.4||2 turbines|1977`,t=new Map;for(let n of e.trim().split(`
`)){let[e,r,i,a,o,s,c,l]=n.split(`|`);for(let n of e.split(`,`))t.set(n,{name:r,seats:i.replace(`-`,` to `),length:+a,span:+o,range:+s,engines:c,first:l})}var n=e=>t.get(e)??null,r=e=>`${Math.round(e/.3048)} ft (${Math.round(e*10)/10} m)`;function i(e,t=!1,n=!1){return[[`Seats`,n?``:e.seats],[`Length`,e.length?r(e.length):``],[t?`Rotor`:`Wingspan`,e.span?r(e.span):``],[`Range`,e.range&&!n?`up to ${(Math.round(e.range*1.15078/100)*100).toLocaleString(`en-US`)} miles`:``],[`Engines`,e.engines],[`First flight`,e.first]].filter(([,e])=>e)}var a=e=>e.replace(/\b[A-Z]{4,}\b/g,e=>e[0]+e.slice(1).toLowerCase()).replace(/ (corp|co|inc|ltd|ptnrsp|llc)\b\.?/gi,``).replace(/\s+/g,` `).trim(),o=(e,t=``)=>n(e)?.name??(a(t)||e);export{o as i,a as n,n as r,i as t};