"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const translations = {
  en: {
    title: "Your Bookmarks",
    courses: "Saved Courses",
    colleges: "Saved Colleges",
    noCourses: "No courses bookmarked yet",
    noColleges: "No colleges bookmarked yet",
    remove: "Remove",
    close: "Close",
    duration: "Duration",
    years: "years",
    year: "year",
    cutoff: "Cut-off",
    fees: "Fees",
    location: "Location",
  },
  hi: {
    title: "आपके बुकमार्क",
    courses: "सहेजे गए पाठ्यक्रम",
    colleges: "सहेजे गए कॉलेज",
    noCourses: "अभी तक कोई पाठ्यक्रम बुकमार्क नहीं किया गया",
    noColleges: "अभी तक कोई कॉलेज बुकमार्क नहीं किया गया",
    remove: "हटाएं",
    close: "बंद करें",
    duration: "अवधि",
    years: "वर्ष",
    year: "वर्ष",
    cutoff: "कट-ऑफ",
    fees: "फीस",
    location: "स्थान",
  },
}

export default function BookmarksSidebar({ bookmarks, onRemoveBookmark, onClose, language }) {
  const t = translations[language]

  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-background border-l border-border shadow-lg z-50 overflow-y-auto">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{t.title}</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            ✕
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Saved Courses */}
        <div>
          <h3 className="font-semibold mb-3">{t.courses}</h3>
          {bookmarks.courses.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t.noCourses}</p>
          ) : (
            <div className="space-y-3">
              {bookmarks.courses.map((course) => (
                <Card key={course.id} className="text-sm">
                  <CardContent className="p-3">
                    <div className="space-y-2">
                      <h4 className="font-medium leading-tight">{course.name}</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {course.duration} {course.duration === 1 ? t.year : t.years}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onRemoveBookmark("courses", course.id)}
                          className="h-6 px-2 text-xs"
                        >
                          {t.remove}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Saved Colleges */}
        <div>
          <h3 className="font-semibold mb-3">{t.colleges}</h3>
          {bookmarks.colleges.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t.noColleges}</p>
          ) : (
            <div className="space-y-3">
              {bookmarks.colleges.map((college) => (
                <Card key={college.id} className="text-sm">
                  <CardContent className="p-3">
                    <div className="space-y-2">
                      <h4 className="font-medium leading-tight">{college.name}</h4>
                      <p className="text-xs text-muted-foreground">{college.location}</p>
                      <div className="flex items-center justify-between text-xs">
                        <div className="space-y-1">
                          <div>
                            <span className="font-medium">{t.cutoff}:</span> {college.cutoff}
                          </div>
                          <div>
                            <span className="font-medium">{t.fees}:</span> {college.fees}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onRemoveBookmark("colleges", college.id)}
                          className="h-6 px-2 text-xs"
                        >
                          {t.remove}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
