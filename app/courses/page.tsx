// app/courses/page.tsx

import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Courses',
};

interface CourseItem {
  id: string;
  name: string;
  desc: string;
  instructor: string;
}

const courses: CourseItem[] = [
  {
    id: '0214213',
    name: 'ชุดวิชากระบวนการออกแบบซอฟต์แวร์แนวใหม่',
    desc: 'แนวคิดและกระบวนการออกแบบซอฟต์แวร์สมัยใหม่ การวางสถาปัตยกรรม และการพัฒนาอย่างเป็นระบบ',
    instructor: 'อ.สุวิมล',
  },
  {
    id: '0214321',
    name: 'ชุดวิชาการออกแบบและพัฒนาเว็บแอปพลิเคชัน',
    desc: 'Next.js + React + DB',
    instructor: 'อ.คณิดา',
  },
  {
    id: '0701333',
    name: 'การจัดการช่องทางการตลาดสมัยใหม่',
    desc: 'การวางแผนและบริหารจัดการช่องทางการจัดจำหน่ายและการตลาดในยุคดิจิทัล',
    instructor: 'อ.นิจกานต์',
  },
  {
    id: '0701334',
    name: 'การสื่อสารทางการตลาดแบบบูรณาการอย่างสร้างสรรค์',
    desc: 'การออกแบบกลยุทธ์และเนื้อหาการสื่อสารการตลาดแบบผสมผสานอย่างสร้างสรรค์',
    instructor: 'อ.นิจกานต์',
  },
];

export default function CoursesPage() {
  return (
    <main className="p-12 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">รายวิชาทั้งหมด (Courses)</h1>
      <div className="grid gap-4">
        {courses.map((course) => (
          <Link
            key={course.id}
            href={`/courses/${course.id}`}
            className="p-5 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all block"
          >
            <p className="text-xs text-gray-400 mb-1">รหัสวิชา: {course.id}</p>
            <h2 className="font-bold text-blue-800 text-lg">{course.name}</h2>
            <p className="text-gray-600 text-sm mt-1">{course.desc}</p>
            <p className="text-gray-500 text-xs mt-2">ผู้สอน: {course.instructor}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}