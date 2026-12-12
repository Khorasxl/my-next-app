// app/courses/[id]/page.tsx
import { Suspense } from 'react';
import LikeButton from '../../../components/LikeButton';
import CourseNotes from '../../../components/CourseNotes';

interface CourseDetail {
  name: string;
  desc: string;
  instructor: string;
}

type Props = {
  params: Promise<{ id: string }>;
};

const courseData: Record<string, CourseDetail> = {
  '0214213': {
    name: 'ชุดวิชากระบวนการออกแบบซอฟต์แวร์แนวใหม่',
    desc: 'แนวคิดและกระบวนการออกแบบซอฟต์แวร์สมัยใหม่ การวางสถาปัตยกรรม และการพัฒนาอย่างเป็นระบบ',
    instructor: 'อ.สุวิมล',
  },
  '0214321': {
    name: 'ชุดวิชาการออกแบบและพัฒนาเว็บแอปพลิเคชัน',
    desc: 'Next.js + React + DB',
    instructor: 'อ.คณิดา',
  },
  '0701333': {
    name: 'การจัดการช่องทางการตลาดสมัยใหม่',
    desc: 'การวางแผนและบริหารจัดการช่องทางการจัดจำหน่ายและการตลาดในยุคดิจิทัล',
    instructor: 'อ.นิจกานต์',
  },
  '0701334': {
    name: 'การสื่อสารทางการตลาดแบบบูรณาการอย่างสร้างสรรค์',
    desc: 'การออกแบบกลยุทธ์และเนื้อหาการสื่อสารการตลาดแบบผสมผสานอย่างสร้างสรรค์',
    instructor: 'อ.นิจกานต์',
  },
};

async function CourseDetailView({ params }: Props) {
  const { id } = await params;
  const course = courseData[id];

  if (!course) {
    return (
      <main className="p-12">
        <h1 className="text-red-500">ไม่พบรายวิชา {id}</h1>
      </main>
    );
  }

  return (
    <main className="p-12">
      <p className="text-gray-500 mb-2">รหัสวิชา: {id}</p>
      <h1 className="text-3xl font-bold text-blue-900">{course.name}</h1>
      <p className="mt-4 text-gray-700">{course.desc}</p>
      <p className="mt-2 text-gray-500">ผู้สอน: {course.instructor}</p>
      <div className="mt-6">
        <LikeButton />
      </div>
      <CourseNotes courseId={id} />
    </main>
  );
}

export default function CourseDetail({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="p-12 text-gray-400">
          กำลังโหลดข้อมูลรายวิชา...
        </main>
      }
    >
      <CourseDetailView params={params} />
    </Suspense>
  );
}