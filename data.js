const idioms=[
["die Katze im Sack kaufen","etwas kaufen, ohne es vorher zu prüfen","eine echte Katze in einem Sack kaufen"],
["für jemanden durchs Feuer gehen","für jemanden alles riskieren","durch ein echtes Feuer laufen"],
["jemandem auf den Leim gehen","auf einen Trick hereinfallen","auf klebrigen Leim treten"],
["jemandem die Stirn bieten","sich mutig widersetzen","die Stirn hinhalten"],
["in den sauren Apfel beißen","etwas Unangenehmes notgedrungen tun","in einen sehr sauren Apfel beißen"],
["sein Ein und Alles sein","jemandem oder jemandem besonders wichtig sein","wirklich alles besitzen"],
["den Kopf in den Sand stecken","ein Problem nicht wahrhaben wollen","den Kopf in Sand vergraben"],
["jemanden aufs Glatteis führen","jemanden täuschen oder in eine Falle locken","jemanden auf Eis führen"],
["etwas ins Leben rufen","etwas gründen oder beginnen","einem Gegenstand Leben geben"],
["jemandem den Laufpass geben","jemanden abweisen oder eine Beziehung beenden","einen Pass zum Laufen überreichen"],
["jemandem den Hof machen","um jemanden werben","einen Bauernhof für jemanden bauen"],
["etwas um jeden Preis tun","etwas unbedingt erreichen wollen","für jede Sache irgendeinen Geldpreis bezahlen"],
["unter die Haube kommen","heiraten","unter eine große Haube kriechen"],
["jemanden auf die Palme bringen","jemanden sehr ärgern","jemanden auf eine Palme hinaufbringen"],
["jemandem etwas auf die Nase binden","jemandem etwas ungefragt erzählen","etwas an der Nase festbinden"],
["die Beine in die Hand nehmen","sehr schnell weglaufen","die eigenen Beine mit den Händen tragen"],
["jemandem reinen Wein einschenken","ehrlich die Wahrheit sagen","klaren Wein in ein Glas gießen"],
["jemanden auf Händen tragen","jemanden besonders liebevoll behandeln","jemanden tatsächlich auf den Händen tragen"],
["über seinen eigenen Schatten springen","sich überwinden","über den eigenen Schatten hüpfen"],
["jemandem auf den Zahn fühlen","jemanden genau prüfen oder ausfragen","einen Zahn betasten"],
["einen Zahn zulegen","schneller werden","einen zusätzlichen Zahn einsetzen"],
["jemanden an der Nase herumführen","jemanden täuschen","jemanden an der Nase führen"],
["jemandem geht ein Licht auf","jemand versteht plötzlich etwas","eine Lampe über jemandem einschalten"],
["jemanden hinters Licht führen","jemanden täuschen","jemanden hinter eine Laterne führen"],
["jemanden mit etwas abspeisen","jemanden mit zu wenig oder etwas Unbefriedigendem abfertigen","jemandem genau dieses Etwas als Speise servieren"]];
const places=["Marktplatz","Wirtshaus","Bäckerei","Bauernhof","Schlossküche","Schulhof","Werkstatt","Jahrmarkt"];
const figures=["Till Eulenspiegel","ein geiziger Wirt","eine schlaue Bäckerin","ein prahlerischer Kaufmann","eine strenge Schlossherrin","ein neugieriger Lehrling","ein selbstgefälliger Bürgermeister"];
const openings=["An einem kühlen Morgen kam Till in eine kleine Stadt.","Auf dem Marktplatz suchte Till nach Arbeit und einem warmen Essen.","Nach einem langen Fußmarsch klopfte Till an eine Tür, hinter der es herrlich duftete."];
const tension=["Zuerst klingt der Auftrag ganz normal.","Dann wiederholt die andere Figur die Redewendung besonders deutlich.","Till nimmt jedes Wort wörtlich und beginnt seinen Plan.","Immer mehr Leute bemerken, dass etwas Merkwürdiges geschieht.","Kurz vor dem Streit zeigt Till, warum er nur den Auftrag befolgt hat."];
function story(i){const [r,b,l]=idioms[i];const p=places[i%places.length],f=figures[(i+1)%figures.length];return {title:`${i+1}. ${r}`,place:p,figure:f,meaning:b,mis:l,sketch:`${f} benutzt die Redewendung „${r}“. Till versteht sie absichtlich wörtlich: ${l}. Daraus entsteht Ärger, bis die doppelte Bedeutung sichtbar wird.`,intro:openings[i%openings.length],point:`Till sagt unschuldig: „Ihr habt doch selbst gesagt: ${r}!“`,end:`Die Umstehenden lachen. ${f} erkennt, dass ungenaue Worte überraschende Folgen haben können.`,full:`${openings[i%openings.length]} Dort begegnete Till ${f}. ${f} wollte besonders klug klingen und sagte schließlich: „Du sollst ${r}.“\n\nTill nickte ernst. Statt die übertragene Bedeutung „${b}“ zu beachten, fasste Till den Satz ganz wörtlich auf. Also versuchte Till Folgendes: ${l}. Anfangs bemerkte niemand die Absicht. Doch bald blieben Menschen stehen, tuschelten und wunderten sich über Tills merkwürdiges Tun.\n\n„Was soll das?“, rief ${f}. Till sah erstaunt auf. „Aber ich tue genau, was Ihr verlangt habt.“ Nun erklärte ${f}, was mit der Redewendung eigentlich gemeint war. Till ließ sich davon nicht beeindrucken.\n\n${`„Ihr habt doch selbst gesagt: ${r}!“, antwortete Till.`} Für einen Augenblick war es still. Dann verstanden die Umstehenden den Wortwitz und lachten. ${f} musste einsehen, dass Till zwar Unsinn gemacht hatte, aber genau auf die Worte gehört hatte.\n\nTill zog weiter. Zurück blieb die Erkenntnis: Wer besonders bildhaft spricht, sollte damit rechnen, dass ein Eulenspiegel die Wörter beim Wort nimmt.`};}
const stories=idioms.map((_,i)=>story(i));


// V3: Didaktische Zusatzdaten: Handlungsskizze, Spannungsbogen und Fuell-/Nebensaetze
const builderTypes=[
 {id:'A',name:'Der Auftrag',arc:['Auftrag wird gegeben','Till nimmt die Redewendung wörtlich','Die Ausführung sorgt für Verwirrung','Der Auftraggeber beschwert sich','Till verteidigt sich mit dem genauen Wortlaut']},
 {id:'B',name:'Die Wette',arc:['Jemand prahlt oder behauptet etwas','Till fordert eine Wette heraus','Die Redewendung wird wörtlich geprüft','Die Zuschauer erwarten das Ergebnis','Till gewinnt durch den Wortwitz']},
 {id:'C',name:'Das Gespräch',arc:['Eine Alltagsszene beginnt','Die Redewendung fällt beiläufig','Till merkt sich die Worte','Das wörtliche Missverständnis wird sichtbar','Im Gespräch wird die doppelte Bedeutung aufgelöst']},
 {id:'D',name:'Die Falle',arc:['Jemand möchte Till hereinlegen','Eine doppeldeutige Formulierung wird benutzt','Till erkennt die Mehrdeutigkeit','Till dreht die Falle wörtlich um','Der Gegner wird durch die eigene Formulierung überlistet']},
 {id:'E',name:'Das Problem',arc:['Eine Figur hat ein Problem','Till soll helfen oder hört einen Rat','Till setzt die Redewendung wörtlich um','Das Problem wird zunächst größer oder komischer','Die Pointe löst die Situation auf']}
];
const fillers={
 atmosphere:['Auf dem Platz herrschte schon seit dem frühen Morgen reges Treiben.','Von allen Seiten waren Stimmen, Schritte und das Klappern von Geschirr zu hören.','Ein paar neugierige Leute blieben stehen und beobachteten, was vor sich ging.','Für einen Augenblick wurde es ganz still.','Niemand ahnte, welche Folgen dieser eine Satz noch haben würde.'],
 transition:['Zunächst schien alles ganz gewöhnlich zu verlaufen.','Wenig später nahm die Sache jedoch eine unerwartete Wendung.','Währenddessen hatte Till längst einen eigenen Plan gefasst.','Je länger die Sache dauerte, desto mehr Menschen wurden aufmerksam.','Schließlich konnte niemand mehr so tun, als wäre nichts geschehen.'],
 action:['Ohne ein weiteres Wort machte sich Till an die Arbeit.','Till sah sich kurz um und begann dann ganz selbstverständlich mit seinem Plan.','Die Umstehenden rückten neugierig näher.','Dabei ließ Till sich überhaupt nicht aus der Ruhe bringen.','Mit größter Sorgfalt führte Till den vermeintlichen Auftrag aus.'],
 dialogue:['„Bist du dir wirklich sicher?“, fragte jemand aus der Menge.','„Ich tue nur, was mir gesagt wurde“, antwortete Till ruhig.','„So war das doch überhaupt nicht gemeint!“, kam sofort der Einwand.','Till hob die Augenbrauen: „Dann hättet Ihr es vielleicht anders sagen sollen.“','„Jetzt erklärt uns endlich, was das alles soll!“, rief jemand.'],
 ending:['Noch auf dem Heimweg erzählten die Leute lachend von der seltsamen Sache.','Von diesem Tag an wählte die betroffene Person ihre Worte deutlich vorsichtiger.','Till aber packte seine wenigen Sachen und zog zufrieden weiter.','Zurück blieb eine Geschichte, über die im Ort noch lange gesprochen wurde.','Manche schüttelten den Kopf, andere mussten noch Stunden später darüber lachen.']
};
stories.forEach((s,i)=>{
 const t=builderTypes[i%5], r=idioms[i];
 s.builder=t.id+' – '+t.name;
 s.sketch=`${s.figure} benutzt „${r[0]}“. Till versteht die Aussage absichtlich wörtlich als „${r[2]}“. Till setzt diese Idee in ${s.place} um. Dadurch entsteht erst Verwunderung, dann ein Konflikt. In der Pointe beruft sich Till auf den genauen Wortlaut und macht die doppelte Bedeutung sichtbar.`;
 s.arc=t.arc.map((x,j)=>`${j+1}. ${x}`).join(' → ');
});


// V4: 25 ausgebaute Mustertexte im Zielkorridor, Builder-Optionen
const storyScenes=[
 ['Marktplatz','ein Kaufmann','eine junge Ziege'],['Dorfplatz','zwei Freunde','eine Reihe kleiner Kerzen'],['Werkstatt','ein Tischler','einen Topf Holzleim'],['Stadttor','ein großspuriger Wachmann','eine Mutprobe'],['Bäckerei','ein Bäcker','einen besonders sauren Apfel'],['Kaufmannshaus','ein reicher Kaufmann','einen kleinen Hund'],['Bauernhof','ein Bauer','einen hohen Sandhaufen'],['Dorfteich','zwei Händler','eine vereiste Fläche'],['Marktplatz','der Bürgermeister','ein Dorffest'],['Wirtshaus','eine Wirtin','einen aufdringlichen Verehrer'],['Bäckerei','ein junger Kaufmann','Hammer und Bretter'],['Markt','ein prahlerischer Händler','eine seltene Vase'],['Gasthaus','eine Hochzeitsgesellschaft','eine riesige Haube'],['Schlossgarten','ein selbstgefälliger Bürgermeister','eine hohe Palme'],['Wirtshaus','ein Wirt','einen neugierigen Gehilfen'],['Bauernhof','ein ungeduldiger Bauer','Wäsche vor dem Gewitter'],['Wirtshaus','ein prahlerischer Wirt','einen Krug Wein'],['Schloss','ein Verwalter','vier kräftige Helfer'],['Jahrmarkt','ein Gaukler','einen Sprungwettbewerb'],['Kontor','ein Kaufmann','einen Bewerber'],['Landstraße','ein Fuhrmann','einen alten Zahn'],['Jahrmarkt','ein Betrüger','ein weiches Band'],['Schule','ein Lehrer','eine Laterne'],['Markt','ein unehrlicher Händler','eine große Laterne'],['Wirtshaus','ein geiziger Wirt','Lohn und Abendessen']
];
function expandedStory(i){
 const s=stories[i], r=idioms[i], sc=storyScenes[i], t=builderTypes[i%5];
 const opening={A:`Auf ${sc[0]} suchte ${sc[1]} jemanden, der einen Auftrag zuverlässig erledigen konnte. Till kam gerade vorbei und hörte aufmerksam zu.`,B:`Auf ${sc[0]} wurde laut gestritten. ${sc[1]} behauptete, etwas ganz Besonderes zu können. Till blieb stehen und schlug eine Wette vor.`,C:`Auf ${sc[0]} begann alles mit einem beiläufigen Gespräch. Till hörte zu, während ${sc[1]} die Redewendung „${r[0]}“ benutzte.`,D:`Auf ${sc[0]} wollte ${sc[1]} Till mit einer schlau klingenden Aufforderung hereinlegen. Till bemerkte die Doppeldeutigkeit sofort, ließ sich aber nichts anmerken.`,E:`Als Till auf ${sc[0]} ankam, steckte ${sc[1]} in Schwierigkeiten. Till sollte helfen, doch der Rat enthielt ausgerechnet die Redewendung „${r[0]}“.`}[t.id];
 const action={A:`Till nahm den Auftrag beim Wort. Statt „${r[1]}“ zu tun, machte Till sich daran, ${r[2]}.`,B:`Die Wette galt. Till bestand darauf, die Worte genau zu prüfen. Aus „${r[0]}“ machte Till deshalb eine wirkliche Probe: ${r[2]}.`,C:`Till sagte zunächst nichts. Erst später zeigte sich, was Till aus dem Gespräch gemacht hatte: ${r[2]}.`,D:`Till drehte die geplante Falle um. Genau die Wörter, mit denen Till getäuscht werden sollte, wurden zum eigenen Nachteil des Gegners: ${r[2]}.`,E:`Till versprach Hilfe, wählte aber die wörtlichste Lösung: ${r[2]}. Dadurch wurde das ursprüngliche Problem zunächst noch größer.`}[t.id];
 const climax={A:'Als das Ergebnis sichtbar wurde, verlangte der Auftraggeber empört eine Erklärung.',B:'Nun warteten alle gespannt darauf, wer die Wette gewinnen würde.',C:'Erst als mehrere Leute stehen blieben, bemerkte die andere Person, was Till angerichtet hatte.',D:'Der Gegner glaubte bereits, Till überlistet zu haben. Genau in diesem Augenblick zeigte Till, wie die Falle wirklich funktionierte.',E:'Die Hilfesuchenden merkten schnell, dass Tills Lösung zwar zu den Worten passte, aber überhaupt nicht zu ihrer Erwartung.'}[t.id];
 const endings=[`„Ihr habt doch selbst gesagt: ${r[0]}“, erwiderte Till ruhig.`,`Till zuckte mit den Schultern. „Ich habe Eure Worte nur besonders genau genommen.“`,`„Vielleicht“, sagte Till, „sollte man sagen, was man meint, wenn man nicht möchte, dass ich tue, was man sagt.“`,`Till lächelte. „Die Wörter waren Eure. Ich habe ihnen nur Beine gemacht.“`,`„Nun kennt Ihr zwei Bedeutungen“, sagte Till. „Die übliche und meine.“`];
 return `${opening} In der Nähe befand sich ${sc[2]}. Zunächst wirkte die Situation völlig alltäglich. Niemand ahnte, dass aus einem einzigen Satz gleich eine Geschichte werden würde.\n\nGemeint war mit der Redewendung natürlich: ${r[1]}. Till fragte trotzdem nach und hörte sich die Worte ein zweites Mal an. Dann nickte Till so ernst, dass niemand Verdacht schöpfte. ${action}\n\nZuerst bemerkten nur wenige Menschen Tills ungewöhnliches Vorgehen. Dann kamen weitere Neugierige hinzu. Manche kicherten, andere rätselten, was Till vorhatte. Till ließ sich nicht stören und arbeitete so sorgfältig weiter, als wäre alles völlig selbstverständlich. ${climax}\n\n„So war das nicht gemeint!“, kam der Einwand. Till blickte auf und antwortete: ${endings[i%endings.length]} Für einen Moment war es still. Dann verstanden die Umstehenden den Gegensatz zwischen der übertragenen und der wörtlichen Bedeutung. Das machte die Situation erst richtig komisch.\n\nTill erklärte nicht lange weiter. Die Leute konnten nun selbst erkennen, warum „${r[0]}“ normalerweise ${r[1]} bedeutet und warum Tills wörtliche Auslegung so sonderbar war. ${s.point} Einige lachten, andere schüttelten den Kopf. ${sc[1]} nahm sich jedenfalls vor, künftig genauer auf die eigenen Worte zu achten. Till packte seine Sachen zusammen und zog weiter. Noch lange erzählte man sich auf ${sc[0]} von dem Tag, an dem ein gewöhnlicher Satz plötzlich ganz wörtlich geworden war.`;
}
stories.forEach((s,i)=>s.full300=expandedStory(i));
const builderChoices={
 characters:figures,
 places:places,
 conflicts:['Der Auftraggeber wird ungeduldig.','Neugierige Zuschauer mischen sich ein.','Die wörtliche Handlung verursacht ein neues Problem.','Eine zweite Figur versteht Tills Plan falsch.','Der Gegner glaubt zunächst, gewonnen zu haben.'],
 points:['Till beruft sich trocken auf den genauen Wortlaut.','Till stellt eine unschuldige Gegenfrage.','Die Zuschauer erkennen die Doppeldeutigkeit zuerst.','Der Gegner muss eingestehen, dass die eigenen Worte schuld waren.','Till erfüllt beide Bedeutungen gleichzeitig.']
};


const qualityChecklist=[
 ['Inhalt','Die Geschichte passt zur gewählten Redewendung.'],
 ['Inhalt','Die übertragene Bedeutung ist erkennbar.'],
 ['Eulenspiegel-Idee','Till nimmt die Redewendung absichtlich wörtlich.'],
 ['Eulenspiegel-Idee','Aus dem Missverständnis entsteht eine konkrete Handlung.'],
 ['Aufbau','Einleitung, Steigerung, Höhepunkt/Pointe und Schluss sind erkennbar.'],
 ['Aufbau','Die Situation wird vor der Pointe mindestens zweimal gesteigert.'],
 ['Pointe','Die Pointe entsteht aus der doppelten Bedeutung.'],
 ['Figuren','Mindestens zwei Figuren handeln oder sprechen.'],
 ['Dialog','Wörtliche Rede bringt die Handlung voran.'],
 ['Dialog','Reaktionen der Figuren machen die Szene lebendig.'],
 ['Sprache','Treffende Verben ersetzen häufiges „sagen“, „machen“ und „gehen“.'],
 ['Sprache','Nebensätze mit als, während, weil, obwohl oder nachdem werden verwendet.'],
 ['Sprache','Unnötige Wiederholungen und leere Füllsätze wurden gestrichen.'],
 ['Sprache','Die Sätze sind unterschiedlich lang und gut lesbar.'],
 ['Schluss','Der Schluss ist kurz und erklärt den Witz nicht erneut.'],
 ['Umfang','Der Text hat ungefähr 270–330 Wörter.'],
 ['Korrektur','Rechtschreibung und Satzzeichen wurden geprüft.'],
 ['Korrektur','Anführungszeichen der wörtlichen Rede wurden geprüft.']
];

// V7 additions: word bank and five-step revision workflow
const wordBank={
 'statt „sagte“':['rief','fragte','antwortete','erwiderte','erklärte','behauptete','murmelte','flüsterte','protestierte'],
 'statt „ging“':['lief','eilte','schlenderte','stapfte','schlich','marschierte','huschte'],
 'Reaktionen':['staunte','stutzte','zögerte','widersprach','schüttelte den Kopf','riss die Augen auf','trat einen Schritt zurück'],
 'Spannung':['plötzlich','im selben Augenblick','noch ehe jemand reagieren konnte','je länger es dauerte','ausgerechnet jetzt']
};
const revisionSteps=[
 ['1. Inhalt',['Redewendung und Bedeutung stimmen','Das wörtliche Missverständnis führt zu einer Handlung','Ort und mindestens zwei Figuren sind klar']],
 ['2. Spannung',['Die Situation steigert sich mindestens zweimal','Der Höhepunkt steht kurz vor der Pointe','Unwichtige Umwege wurden gekürzt']],
 ['3. Dialog',['Wörtliche Rede bringt die Handlung voran','Sprechverben und Reaktionen sind abwechslungsreich','Die Figuren klingen unterscheidbar']],
 ['4. Sprache',['Treffende Verben statt leerer Füllwörter','Nebensätze und unterschiedlich lange Sätze','Keine unnötigen Wiederholungen']],
 ['5. Korrektur',['Groß- und Kleinschreibung geprüft','Kommas und Satzzeichen geprüft','Anführungszeichen der wörtlichen Rede geprüft']]
];
// One additional story-specific editing focus per model keeps comparison purposeful.
const storyFocus=idioms.map((r,i)=>[
 'Achte besonders darauf, wie der Auftrag den Konflikt auslöst.',
 'Beobachte, wie die Wette eine klare Erwartung aufbaut.',
 'Achte darauf, wie ein beiläufiger Satz später wichtig wird.',
 'Untersuche, wie Till die geplante Falle umdreht.',
 'Beobachte, wie eine scheinbare Hilfe das Problem zunächst vergrößert.'
][i%5]);
