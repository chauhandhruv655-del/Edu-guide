"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const translations = {
  en: {
    title: "Nearby Government Colleges",
    subtitle: "Find government colleges with your preferred courses",
    searchPlaceholder: "Search colleges...",
    location: "Location",
    cutoff: "Cut-off",
    courses: "Available Courses",
    bookmark: "Bookmark",
    bookmarked: "Bookmarked",
    noResults: "No colleges found matching your search.",
    filterByState: "Filter by State",
    allStates: "All States",
    fees: "Annual Fees",
    established: "Established",
    ranking: "NIRF Ranking",
    back: "Back to Dashboard", // Added back button text
  },
  hi: {
    title: "नजदीकी सरकारी कॉलेज",
    subtitle: "अपने पसंदीदा पाठ्यक्रमों के साथ सरकारी कॉलेज खोजें",
    searchPlaceholder: "कॉलेज खोजें...",
    location: "स्थान",
    cutoff: "कट-ऑफ",
    courses: "उपलब्ध पाठ्यक्रम",
    bookmark: "बुकमार्क करें",
    bookmarked: "बुकमार्क किया गया",
    noResults: "आपकी खोज से मेल खाने वाला कोई कॉलेज नहीं मिला।",
    filterByState: "राज्य के अनुसार फ़िल्टर करें",
    allStates: "सभी राज्य",
    fees: "वार्षिक फीस",
    established: "स्थापित",
    ranking: "NIRF रैंकिंग",
    back: "डैशबोर्ड पर वापस जाएं", // Added back button text in Hindi
  },
}

const collegesData = {
  en: [
    {
      id: 1,
      name: "Indian Institute of Technology Delhi",
      location: "New Delhi, Delhi",
      state: "Delhi",
      type: "Engineering",
      cutoff: "99.5%",
      fees: "₹2,50,000",
      established: 1961,
      ranking: 2,
      courses: ["B.Tech Computer Science", "B.Tech Mechanical", "B.Tech Civil", "B.Tech Electrical"],
    },
    {
      id: 2,
      name: "All India Institute of Medical Sciences",
      location: "New Delhi, Delhi",
      state: "Delhi",
      type: "Medical",
      cutoff: "99.9%",
      fees: "₹1,50,000",
      established: 1956,
      ranking: 1,
      courses: ["MBBS", "BDS", "B.Sc Nursing", "B.Pharma"],
    },
    {
      id: 3,
      name: "Delhi University",
      location: "New Delhi, Delhi",
      state: "Delhi",
      type: "General",
      cutoff: "95%",
      fees: "₹50,000",
      established: 1922,
      ranking: 12,
      courses: ["B.A Economics", "B.Com", "B.Sc Mathematics", "B.A English"],
    },
    {
      id: 4,
      name: "Indian Institute of Management Ahmedabad",
      location: "Ahmedabad, Gujarat",
      state: "Gujarat",
      type: "Management",
      cutoff: "99%",
      fees: "₹25,00,000",
      established: 1961,
      ranking: 1,
      courses: ["MBA", "Executive MBA", "Fellow Programme"],
    },
    {
      id: 5,
      name: "Jawaharlal Nehru University",
      location: "New Delhi, Delhi",
      state: "Delhi",
      type: "General",
      cutoff: "85%",
      fees: "₹30,000",
      established: 1969,
      ranking: 3,
      courses: ["B.A Political Science", "M.A International Relations", "B.A History"],
    },
    {
      id: 6,
      name: "Indian Statistical Institute",
      location: "Kolkata, West Bengal",
      state: "West Bengal",
      type: "Statistics",
      cutoff: "95%",
      fees: "₹1,00,000",
      established: 1931,
      ranking: 15,
      courses: ["B.Stat", "B.Math", "M.Stat", "M.Tech Computer Science"],
    },
    {
      id: 7,
      name: "National Institute of Technology Karnataka",
      location: "Surathkal, Karnataka",
      state: "Karnataka",
      type: "Engineering",
      cutoff: "97%",
      fees: "₹1,50,000",
      established: 1960,
      ranking: 13,
      courses: ["B.Tech IT", "B.Tech Chemical", "B.Tech Mining", "B.Arch"],
    },
    {
      id: 8,
      name: "Banaras Hindu University",
      location: "Varanasi, Uttar Pradesh",
      state: "Uttar Pradesh",
      type: "General",
      cutoff: "80%",
      fees: "₹40,000",
      established: 1916,
      ranking: 10,
      courses: ["B.A Sanskrit", "B.Sc Physics", "B.Com", "BCA"],
    },
  ],
  hi: [
    {
      id: 1,
      name: "भारतीय प्रौद्योगिकी संस्थान दिल्ली",
      location: "नई दिल्ली, दिल्ली",
      state: "दिल्ली",
      type: "इंजीनियरिंग",
      cutoff: "99.5%",
      fees: "₹2,50,000",
      established: 1961,
      ranking: 2,
      courses: ["बी.टेक कंप्यूटर साइंस", "बी.टेक मैकेनिकल", "बी.टेक सिविल", "बी.टेक इलेक्ट्रिकल"],
    },
    {
      id: 2,
      name: "अखिल भारतीय आयुर्विज्ञान संस्थान",
      location: "नई दिल्ली, दिल्ली",
      state: "दिल्ली",
      type: "मेडिकल",
      cutoff: "99.9%",
      fees: "₹1,50,000",
      established: 1956,
      ranking: 1,
      courses: ["MBBS", "BDS", "बी.एससी नर्सिंग", "बी.फार्मा"],
    },
    {
      id: 3,
      name: "दिल्ली विश्वविद्यालय",
      location: "नई दिल्ली, दिल्ली",
      state: "दिल्ली",
      type: "सामान्य",
      cutoff: "95%",
      fees: "₹50,000",
      established: 1922,
      ranking: 12,
      courses: ["बी.ए अर्थशास्त्र", "बी.कॉम", "बी.एससी गणित", "बी.ए अंग्रेजी"],
    },
    {
      id: 4,
      name: "भारतीय प्रबंधन संस्थान अहमदाबाद",
      location: "अहमदाबाद, गुजरात",
      state: "गुजरात",
      type: "प्रबंधन",
      cutoff: "99%",
      fees: "₹25,00,000",
      established: 1961,
      ranking: 1,
      courses: ["MBA", "एक्जीक्यूटिव MBA", "फेलो प्रोग्राम"],
    },
    {
      id: 5,
      name: "जवाहरलाल नेहरू विश्वविद्यालय",
      location: "नई दिल्ली, दिल्ली",
      state: "दिल्ली",
      type: "सामान्य",
      cutoff: "85%",
      fees: "₹30,000",
      established: 1969,
      ranking: 3,
      courses: ["बी.ए राजनीति विज्ञान", "एम.ए अंतर्राष्ट्रीय संबंध", "बी.ए इतिहास"],
    },
    {
      id: 6,
      name: "भारतीय सांख्यिकी संस्थान",
      location: "कोलकाता, पश्चिम बंगाल",
      state: "पश्चिम बंगाल",
      type: "सांख्यिकी",
      cutoff: "95%",
      fees: "₹1,00,000",
      established: 1931,
      ranking: 15,
      courses: ["बी.स्टेट", "बी.मैथ", "एम.स्टेट", "एम.टेक कंप्यूटर साइंस"],
    },
    {
      id: 7,
      name: "राष्ट्रीय प्रौद्योगिकी संस्थान कर्नाटक",
      location: "सुरथकल, कर्नाटक",
      state: "कर्नाटक",
      type: "इंजीनियरिंग",
      cutoff: "97%",
      fees: "₹1,50,000",
      established: 1960,
      ranking: 13,
      courses: ["बी.टेक IT", "बी.टेक केमिकल", "बी.टेक माइनिंग", "बी.आर्क"],
    },
    {
      id: 8,
      name: "बनारस हिंदू विश्वविद्यालय",
      location: "वाराणसी, उत्तर प्रदेश",
      state: "उत्तर प्रदेश",
      type: "सामान्य",
      cutoff: "80%",
      fees: "₹40,000",
      established: 1916,
      ranking: 10,
      courses: ["बी.ए संस्कृत", "बी.एससी भौतिकी", "बी.कॉम", "BCA"],
    },
  ],
}

export default function CollegesList({ onBookmark, bookmarkedColleges, onBack, language }) {
  const [selectedState, setSelectedState] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const t = translations[language]
  const colleges = collegesData[language]

  const states = ["all", ...new Set(colleges.map((college) => college.state))]
  const stateOptions = states.map((state) => ({
    value: state,
    label: state === "all" ? t.allStates : state,
  }))

  const filteredColleges = colleges.filter((college) => {
    const matchesState = selectedState === "all" || college.state === selectedState
    const matchesSearch = college.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesState && matchesSearch
  })

  const isBookmarked = (collegeId) => {
    return bookmarkedColleges.some((college) => college.id === collegeId)
  }

  const handleBookmark = (college) => {
    if (!isBookmarked(college.id)) {
      onBookmark(college)
    }
  }

  const typeColors = {
    Engineering: "bg-blue-100 text-blue-800",
    Medical: "bg-red-100 text-red-800",
    Management: "bg-green-100 text-green-800",
    General: "bg-purple-100 text-purple-800",
    Statistics: "bg-orange-100 text-orange-800",
    इंजीनियरिंग: "bg-blue-100 text-blue-800",
    मेडिकल: "bg-red-100 text-red-800",
    प्रबंधन: "bg-green-100 text-green-800",
    सामान्य: "bg-purple-100 text-purple-800",
    सांख्यिकी: "bg-orange-100 text-orange-800",
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t.back}
        </Button>
      </div>

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">{t.title}</h1>
        <p className="text-muted-foreground">{t.subtitle}</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {stateOptions.map((option) => (
            <Button
              key={option.value}
              variant={selectedState === option.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedState(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Colleges Grid */}
      {filteredColleges.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">{t.noResults}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredColleges.map((college) => (
            <Card key={college.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-lg leading-tight">{college.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{college.location}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={typeColors[college.type]}>{college.type}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {t.ranking} #{college.ranking}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant={isBookmarked(college.id) ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleBookmark(college)}
                    disabled={isBookmarked(college.id)}
                  >
                    {isBookmarked(college.id) ? t.bookmarked : t.bookmark}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold">{t.cutoff}:</span>
                    <span className="ml-2 text-primary font-bold">{college.cutoff}</span>
                  </div>
                  <div>
                    <span className="font-semibold">{t.fees}:</span>
                    <span className="ml-2">{college.fees}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="font-semibold">{t.established}:</span>
                    <span className="ml-2">{college.established}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">{t.courses}</h4>
                  <div className="flex flex-wrap gap-2">
                    {college.courses.slice(0, 3).map((course, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {course}
                      </Badge>
                    ))}
                    {college.courses.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{college.courses.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
