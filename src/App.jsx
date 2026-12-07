import { courseById, defaultCourse } from './content/index.js'
import { isStandalone, onlyCourseId } from './lib/edition.js'
import { LearnerProvider } from './lib/learner.jsx'
import { useRoute, go } from './lib/router.js'
import Catalog from './screens/Catalog.jsx'
import CourseHome from './screens/CourseHome.jsx'
import Worksheets from './screens/Worksheets.jsx'
import Lesson from './engine/Lesson.jsx'
import AlgebraHome from './engine/algebra/AlgebraHome.jsx'
import AlgebraLesson from './engine/algebra/AlgebraLesson.jsx'
import AlgebraRefresher from './engine/algebra/AlgebraRefresher.jsx'
import { PATH_IDS, readPathChoice } from './lib/algebra.js'

// Tweakables from the handoff. 20 switches the stage rail to the shorter
// timings; showTimings false hides them altogether.
const SESSION_MINUTES = 30
const SHOW_TIMINGS = true

// Read directly rather than through src/lib/edition.js, for the same reason
// the class list is: the define substitutes a literal, so this folds while the
// bundle is written and the catalog screen leaves a standalone build instead of
// sitting in it unreachable. `isStandalone` below is the same fact, and is what
// the rest of the component uses — a value that has been through another module
// is fine for a runtime branch, and no use at all for a disappearing one.
const ONLY_AT_BUILD = typeof __ONLY_COURSE__ !== 'undefined' ? __ONLY_COURSE__ : null

/** `lesson-08` → 8, for the Algebra Companion's numbered lessons. */
const lessonNumber = (id) => {
  const m = /^lesson-(\d{1,2})$/.exec(id ?? '')
  const n = m ? Number(m[1]) : NaN
  return n >= 1 && n <= 30 ? n : null
}

export default function App() {
  const route = useRoute()
  const { pathId, stageId, deeper } = route

  // In the university, no class in the address means the catalog. A standalone
  // class has no catalog — this build contains one class — so every address in
  // it resolves to that class, and the wordmark at the top left becomes plain
  // text rather than a link to a screen that is not in the bundle.
  //
  // An address naming a DIFFERENT class, which is what a link copied out of the
  // university looks like, resolves to this class's HOME rather than to its
  // lesson of the same number: lesson 3 of a class you do not have is not
  // lesson 3 of the one you do, and silently serving the wrong one is worse
  // than starting at the front door.
  const courseId = isStandalone ? onlyCourseId : route.courseId
  const strayClass = isStandalone && route.courseId && route.courseId !== onlyCourseId
  const lessonId = strayClass ? null : route.lessonId

  const course = courseId ? courseById(courseId) : null
  const onCatalog = isStandalone ? undefined : () => go('/')

  // The Algebra Companion is built on a different lesson shape and has its own
  // home and player — see src/content/algebra/course.js for why.
  if (course?.kind === 'algebra') {
    const n = lessonNumber(lessonId)
    const path = PATH_IDS.includes(pathId) ? pathId : (readPathChoice() ?? 'learn')
    const openLesson = (num, p, stage, deep) => {
      const tail = [stage, deep ? 'deeper' : null].filter(Boolean).join('/')
      go(`/${course.id}/lesson-${String(num).padStart(2, '0')}/${p ?? path}${tail ? `/${tail}` : ''}`)
    }
    const screen = lessonId === 'refresher' ? (
      <AlgebraRefresher
        onOpenLesson={openLesson}
        onHome={() => go(`/${course.id}`)}
        onCatalog={onCatalog}
      />
    ) : n ? (
      <AlgebraLesson
        course={course}
        n={n}
        path={path}
        openStage={stageId && stageId !== 'deeper' ? stageId : null}
        openDeeper={deeper}
        onPath={(p) => openLesson(n, p)}
        onLesson={(num) => openLesson(num, path)}
        onHome={() => go(`/${course.id}`)}
        onCatalog={onCatalog}
      />
    ) : (
      <AlgebraHome
        course={course}
        onOpenLesson={openLesson}
        onRefresher={() => go(`/${course.id}/refresher`)}
        onCatalog={onCatalog}
      />
    )
    return (
      <LearnerProvider key={course.id} course={course}>
        {screen}
      </LearnerProvider>
    )
  }

  const lesson = course && lessonId ? course.lessons[lessonId] : null

  // `#/navigation/worksheets` is the one route under a class that is not a
  // lesson: the Field Guide's three practical appendices, which belong to the
  // class rather than to any one day of it. Only Navigation defines them.
  const wantsWorksheets = lessonId === 'worksheets' && Boolean(course?.worksheets)

  // An unknown class in the address bar means the catalog, not an error page —
  // and in a standalone class it cannot arise at all, because `course` is
  // resolved above and is never null there.
  const screen = !course ? (
    ONLY_AT_BUILD ? null : <Catalog onOpenCourse={(id) => go(`/${id}`)} />
  ) : wantsWorksheets ? (
    <Worksheets
      course={course}
      onHome={() => go(`/${course.id}`)}
      onCatalog={onCatalog}
    />
  ) : lesson ? (
    <Lesson
      course={course}
      lesson={lesson}
      sessionMinutes={SESSION_MINUTES}
      showTimings={SHOW_TIMINGS}
      onHome={() => go(`/${course.id}`)}
      onCatalog={onCatalog}
    />
  ) : (
    <CourseHome
      course={course}
      sessionMinutes={SESSION_MINUTES}
      onOpenLesson={(id) => go(`/${course.id}/${id}`)}
      onWorksheets={() => go(`/${course.id}/worksheets`)}
      onCatalog={onCatalog}
    />
  )

  return (
    <LearnerProvider key={course?.id ?? 'catalog'} course={course ?? defaultCourse}>
      {screen}
    </LearnerProvider>
  )
}
