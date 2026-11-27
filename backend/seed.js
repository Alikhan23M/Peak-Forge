require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');
const Plan = require('./models/Plan');
const Certification = require('./models/Certification');
const GymSettings = require('./models/GymSettings');
const Trainer = require('./models/Trainer');
const IssuedCertificate = require('./models/IssuedCertificate');
const Course = require('./models/Course');
const Event = require('./models/Event');

const seedData = async () => {
  await connectDB();

  // ─── 1. Seed Admin ─────────────────────────────────────────────────────────
  const adminEmail = process.env.ADMIN_SEED_EMAIL || 'admin@peakforge.com';
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || 'Admin@123';

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await Admin.create({
      email: adminEmail,
      password: adminPassword,
      name: 'PeakForge Academy Admin',
    });
    console.log(`✅ Admin created: ${adminEmail}`);
  } else {
    console.log(`ℹ️  Admin already exists: ${adminEmail}`);
  }

  // ─── 2. Seed Plans ─────────────────────────────────────────────────────────
  const planCount = await Plan.countDocuments();
  if (planCount === 0) {
    const samplePlans = [
      {
        name: 'Basic',
        duration: '1 Month',
        price: 3000,
        features: ['Cardio Area', 'Locker Room'],
        isPopular: false,
        isActive: true,
      },
      {
        name: 'Standard',
        duration: '3 Months',
        price: 7500,
        features: ['Cardio', 'Weight Training', 'Locker Room'],
        isPopular: true,
        isActive: true,
      },
      {
        name: 'Premium',
        duration: '6 Months',
        price: 13000,
        features: ['All Areas', 'Personal Trainer 2x/week', 'Nutrition Guide'],
        isPopular: false,
        isActive: true,
      },
      {
        name: 'Elite Annual',
        duration: '12 Months',
        price: 22000,
        features: ['All Areas', 'Unlimited Personal Training', 'Nutrition Consultation', 'Sauna Access'],
        isPopular: false,
        isActive: true,
      },
    ];

    await Plan.insertMany(samplePlans);
    console.log(`✅ ${samplePlans.length} sample plans inserted.`);
  } else {
    console.log(`ℹ️  Plans already exist (${planCount} found). Skipping.`);
  }

  // ─── 3. Seed Certifications ────────────────────────────────────────────────
  const certCount = await Certification.countDocuments();
  if (certCount === 0) {
    const sampleCerts = [
      {
        title: 'Best Gym of the Year',
        issuingBody: 'Pakistan Fitness Council',
        year: 2023,
        category: 'Award',
        imageUrl: null,
        description: 'Recognized as the top-performing gym in the region for 2023.',
      },
      {
        title: 'ISO 9001:2015 Quality Management',
        issuingBody: 'International Organization for Standardization',
        year: 2022,
        category: 'License',
        imageUrl: null,
        description: 'Certified for maintaining international quality management standards.',
      },
      {
        title: 'Official Partner – National Sports Federation',
        issuingBody: 'National Sports Federation of Pakistan',
        year: 2024,
        category: 'Partnership',
        imageUrl: null,
        description: 'Proud official fitness partner of the National Sports Federation.',
      },
    ];

    await Certification.insertMany(sampleCerts);
    console.log(`✅ ${sampleCerts.length} sample certifications inserted.`);
  } else {
    console.log(`ℹ️  Certifications already exist (${certCount} found). Skipping.`);
  }

  // ─── 4. Seed Compulsory Gym Settings ────────────────────────────────────────
  let existingSettings = await GymSettings.findOne();
  if (!existingSettings) {
    existingSettings = await GymSettings.create({
      gymFee: 2000,
      monthlyFee: 3000,
      description: 'Standard compulsory gym admission fee and monthly charges.',
      address: 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi',
      email: 'finessfactoryGYm@gmail.com',
      phone: '+92 313 9000000',
      whatsapp: '+92 313 9000000',
      weekdayHours: 'Monday – Saturday: 6:00 AM – 11:30 PM',
      sundayHours: 'Sunday: 4:00 PM – 10:00 PM',
      hoursNote: 'PeakForge Accredited S&C Facility',
      facebookUrl: 'https://www.facebook.com/share/1NUvECVRiR/',
    });
    console.log('✅ Compulsory Gym Fees initialized: Gym Fee = PKR 2,000, Monthly Fee = PKR 3,000');
  } else {
    existingSettings.address = 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi';
    existingSettings.email = 'finessfactoryGYm@gmail.com';
    existingSettings.facebookUrl = 'https://www.facebook.com/share/1NUvECVRiR/';
    existingSettings.weekdayHours = existingSettings.weekdayHours || 'Monday – Saturday: 6:00 AM – 11:30 PM';
    existingSettings.sundayHours = existingSettings.sundayHours || 'Sunday: 4:00 PM – 10:00 PM';
    existingSettings.hoursNote = 'PeakForge Accredited S&C Facility';
    existingSettings.lockerFee = existingSettings.lockerFee || 500;
    await existingSettings.save();
    console.log(`ℹ️  PeakForge Academy Settings updated: Address = Swabi, Email = finessfactoryGYm@gmail.com`);
  }

  // ─── 5. Seed Single Trainer Profile ────────────────────────────────────────
  const trainerCount = await Trainer.countDocuments();
  if (trainerCount === 0) {
    const singleTrainer = {
      name: 'Coach Hamza Khan',
      title: 'Founder & Head Performance Coach',
      tagline: 'Transforming mindsets, building elite physiques, and certifying excellence.',
      specialty: 'Hypertrophy, Powerlifting & Biomechanics Specialist',
      experience: '8+ Years Professional Experience',
      bio: 'Certified Master Fitness Coach and sports performance nutritionist. With over 8 years dedicated to strength conditioning, hypertrophy science, and physique transformation, Coach Hamza has personally mentored hundreds of clients and certified aspiring fitness specialists.',
      imageUrl: null,
      phone: '+92 313 9000000',
      whatsapp: '+92 313 9000000',
      instagramUrl: 'https://instagram.com',
      order: 1,
      isActive: true,
      certifications: [
        { name: 'CSCS (Certified Strength & Conditioning Specialist)', issuingBody: 'NSCA', year: 2019 },
        { name: 'Master Personal Trainer (Level 4)', issuingBody: 'International Fitness Institute', year: 2020 },
        { name: 'Sports Performance Nutrition Specialist', issuingBody: 'Precision Nutrition', year: 2021 },
        { name: 'Advanced Barbell Biomechanics Certification', issuingBody: 'Global Strength Council', year: 2022 },
      ],
      education: [
        { degree: 'B.S. Exercise & Sports Science', institution: 'National University of Sciences', year: 2018 },
        { degree: 'Diploma in Advanced Kinesiology', institution: 'Sports Medicine Academy', year: 2020 },
      ],
      achievements: [
        'Over 350+ individual physique transformations completed',
        'Official Coach for 2023 National Powerlifting Championship qualifiers',
        'Certified over 40+ junior coaches and fitness leaders',
        'Featured in Regional Sports & Athletic Performance Symposium 2024',
      ],
    };

    await Trainer.create(singleTrainer);
    console.log(`✅ Single Trainer profile created: ${singleTrainer.name}`);
  } else {
    console.log(`ℹ️  Trainers already exist (${trainerCount} found). Skipping.`);
  }

  // ─── 6. Seed Sample Issued Certificates ─────────────────────────────────────
  const issuedCount = await IssuedCertificate.countDocuments();
  if (issuedCount === 0) {
    const sampleIssued = [
      {
        clientName: 'Muhammad Zaid',
        clientEmail: 'zaid.fitness@example.com',
        clientPhone: '+92 300 1234567',
        certificateTitle: 'Advanced Hypertrophy & Power Building Mastery',
        description: 'Successfully completed the 16-week intensive progressive overload strength program with exceptional form mastery and muscular conditioning.',
        category: 'Completion',
        status: 'Active',
        issueDate: new Date('2024-01-15'),
        verificationKey: 'FF-A89C42-7E1B',
      },
      {
        clientName: 'Sheraz Khan',
        clientEmail: 'sheraz.k@example.com',
        clientPhone: '+92 333 9876543',
        certificateTitle: 'Elite Physique Transformation Excellence',
        description: 'Awarded for achieving top-tier body recomposition (-12% body fat, +6kg lean mass) and exemplary athletic discipline.',
        category: 'Achievement',
        status: 'Active',
        issueDate: new Date('2024-04-10'),
        verificationKey: 'FF-B52D90-3F4A',
      },
      {
        clientName: 'Danyal Malik',
        clientEmail: 'danyal.m@example.com',
        clientPhone: '+92 312 5551234',
        certificateTitle: 'Functional Movement & Core Stability Specialist',
        description: 'Demonstrated mastery in kettlebell complexes, injury prevention protocols, and multi-planar athletic conditioning.',
        category: 'Specialist',
        status: 'Active',
        issueDate: new Date('2024-08-20'),
        verificationKey: 'FF-C31E88-9B2C',
      },
    ];

    await IssuedCertificate.insertMany(sampleIssued);
    console.log(`✅ ${sampleIssued.length} sample issued certificates created.`);
  } else {
    console.log(`ℹ️  Issued certificates already exist (${issuedCount} found). Skipping.`);
  }

  // ─── 7. Seed Academy Courses ──────────────────────────────────────────────
  const courseCount = await Course.countDocuments();
  if (courseCount === 0) {
    const sampleCourses = [
      {
        title: 'Level 1: Foundation Strength & Conditioning (FSCC)',
        code: 'FSCC-L1',
        level: 'Level 1 - Foundation',
        duration: '6 Weeks (Hybrid: Online + Weekend Lab)',
        price: 25000,
        format: 'Hybrid (Online Lectures + Hands-on Gym Lab)',
        description: 'Evidence-based entry-level credential designed for aspiring strength coaches, personal trainers, and physical education professionals.',
        prerequisites: 'Open to all fitness enthusiasts, gym trainers, and sports students.',
        curriculum: [
          'Applied Functional Anatomy & Joint Biomechanics',
          'Movement Competency & Dynamic Warm-Up Protocols',
          'Barbell Fundamentals (Squat, Bench, Deadlift, Overhead Press)',
          'Periodization Basics: Linear & Undulating Models',
          'Client Assessment, Movement Screening & Exercise Prescription',
        ],
        certificationIssued: 'Accredited Level-1 Strength & Conditioning Coach (FSCC-L1)',
        isPopular: true,
        isActive: true,
        order: 1,
      },
      {
        title: 'Level 2: Certified Strength & Conditioning Specialist (CSCS)',
        code: 'CSCS-L2',
        level: 'Level 2 - Specialist',
        duration: '10 Weeks (Advanced Hybrid)',
        price: 45000,
        format: 'Hybrid (Clinical Labs + Virtual Masterclasses)',
        description: 'Elite performance specialization covering athletic power development, Olympic lifting derivatives, high-velocity training, and return-to-play rehabilitation.',
        prerequisites: 'Completion of Level 1 FSCC or equivalent sports science degree.',
        curriculum: [
          'Force-Velocity Profiling & Velocity-Based Training (VBT)',
          'Olympic Weightlifting Mechanics: Clean, Snatch & Jerk Progressions',
          'Speed, Agility & Change of Direction (COD) Biomechanics',
          'Sports Injury Prevention & Return-to-Play Rehabilitation Protocols',
          'Energy System Development & Advanced High-Performance Conditioning',
        ],
        certificationIssued: 'Certified Strength & Conditioning Specialist (CSCS-L2)',
        isPopular: true,
        isActive: true,
        order: 2,
      },
      {
        title: 'Level 3: Master High-Performance Director (ASCS)',
        code: 'ASCS-L3',
        level: 'Level 3 - Master Coach',
        duration: '16 Weeks (Executive Fellowship)',
        price: 75000,
        format: 'Onsite Intensive + Research Dissertation',
        description: 'Premier leadership certification for head coaches, athletic directors, and sports science practitioners heading national or professional sports teams.',
        prerequisites: 'Level 2 CSCS with minimum 2 years verified coaching experience.',
        curriculum: [
          'Integrated Long-Term Athletic Development (LTAD) Models',
          'Advanced Neuromuscular Biomechanics & Electromyography (EMG)',
          'GPS Monitoring, Load Management & Acute:Chronic Workload Ratios',
          'Nutrition, Ergogenic Aids & Recovery Science for Elite Athletes',
          'Leadership, Team Culture & High-Performance Program Direction',
        ],
        certificationIssued: 'Fellow in High-Performance Strength & Conditioning (ASCS-L3)',
        isPopular: false,
        isActive: true,
        order: 3,
      },
      {
        title: 'Masterclass: Biomechanics & Movement Analysis',
        code: 'WS-BIO',
        level: 'Workshop & Masterclass',
        duration: '2 Days Intensive Lab',
        price: 15000,
        format: 'Onsite Practical Workshop',
        description: 'Hands-on clinical workshop diagnosing movement compensation, kinetic chain leaks, and barbell optimization using video and sensor analysis.',
        prerequisites: 'Open to coaches, physiotherapists, and personal trainers.',
        curriculum: [
          '2D Video Motion Capture & Joint Angle Analysis',
          'Spinal Mechanics & Lumbo-Pelvic Stability under Heavy Loads',
          'Corrective Exercise Strategies for Asymmetries & Kinetic Leaks',
        ],
        certificationIssued: 'Continuing Education Credential in Sports Biomechanics',
        isPopular: false,
        isActive: true,
        order: 4,
      },
    ];

    await Course.insertMany(sampleCourses);
    console.log(`✅ ${sampleCourses.length} academy courses created.`);
  } else {
    console.log(`ℹ️  Courses already exist (${courseCount} found). Skipping.`);
  }

  // ─── 8. Seed Academy Events & Workshops ────────────────────────────────────
  const eventCount = await Event.countDocuments();
  if (eventCount === 0) {
    const sampleEvents = [
      {
        title: 'National Strength & Conditioning Symposium 2026',
        eventType: 'Conference',
        date: 'April 18–19, 2026',
        time: '9:00 AM – 6:00 PM',
        venue: 'Islamabad Sports Complex & Convention Center',
        city: 'Islamabad',
        speaker: 'Lead Academy Faculty & International Sports Scientists',
        price: 8000,
        seatsTotal: 120,
        seatsLeft: 34,
        description: 'Pakistan premier gathering of sports scientists, coaches, and physiotherapists presenting groundbreaking research in high-performance conditioning.',
        topics: [
          'Evidence-Based Periodization in Combat & Field Sports',
          'Olympic Lifting Derivatives for Team Athletes',
          'ACL Injury Prevention & Return-to-Play Protocols',
        ],
        isActive: true,
      },
      {
        title: 'Hands-On Barbell Mastery & Olympic Weightlifting Clinic',
        eventType: 'Hands-on Clinic',
        date: 'May 02, 2026',
        time: '10:00 AM – 5:00 PM',
        venue: 'PeakForge Academy Campus, Panjpir Swabi',
        city: 'Swabi',
        speaker: 'Coach Niqab Ali & National Lifting Champions',
        price: 5000,
        seatsTotal: 25,
        seatsLeft: 8,
        description: 'Intensive on-the-platform coaching clinic covering Snatch & Clean-and-Jerk mechanics, bar path kinematics, and hands-on error cueing.',
        topics: [
          'Catch Position Mobility & Overhead Stability',
          'Kinetic Chain Power Transfers in the Second Pull',
          'Programming Olympic Derivatives for Non-Lifters',
        ],
        isActive: true,
      },
      {
        title: 'Youth Athletic Development & Long-Term Conditioning Workshop',
        eventType: 'Workshop',
        date: 'May 23, 2026',
        time: '1:00 PM – 6:00 PM',
        venue: 'Peshawar Sports Science Hall, University Road',
        city: 'Peshawar',
        speaker: 'Exercise Physiology & Youth Development Faculty',
        price: 3500,
        seatsTotal: 40,
        seatsLeft: 19,
        description: 'Safe, progressive conditioning guidelines for adolescent and school athletes to maximize speed, bone density, and movement literacy.',
        topics: [
          'Debunking Growth Plate & Resistance Myths',
          'Speed Mechanics & Sprint Biomechanics for Teenagers',
          'Agility Circuits & Movement Agility Testing',
        ],
        isActive: true,
      },
    ];

    await Event.insertMany(sampleEvents);
    console.log(`✅ ${sampleEvents.length} academy events created.`);
  } else {
    console.log(`ℹ️  Events already exist (${eventCount} found). Skipping.`);
  }

  // ─── 9. Ensure Multi-Member Faculty Team ──────────────────────────────────
  const facultyCount = await Trainer.countDocuments();
  if (facultyCount < 3) {
    const additionalFaculty = [
      {
        name: 'Dr. Tariq Mahmood',
        title: 'Head of Sports Biomechanics & Clinical Rehab',
        tagline: 'Bridging exercise kinesiology with world-class athletic durability.',
        specialty: 'Clinical Biomechanics, EMG Analysis & Return-to-Play',
        experience: '12+ Years Clinical & Academic Experience',
        bio: 'Doctor of Physical Therapy and Sports Science Researcher. Former consultant for provincial athletic delegations, specializing in force-vector analysis, movement screens, and injury mitigation.',
        phone: '+92 313 9000002',
        whatsapp: '+92 313 9000002',
        instagramUrl: 'https://instagram.com',
        order: 2,
        isActive: true,
        certifications: [
          { name: 'Fellow in Sports Biomechanics', issuingBody: 'International Biomechanics Society', year: 2017 },
          { name: 'Certified Strength & Conditioning Specialist', issuingBody: 'NSCA', year: 2018 },
        ],
        education: [
          { degree: 'Doctor of Physical Therapy (DPT)', institution: 'Khyber Medical University', year: 2014 },
          { degree: 'M.Phil Sports Kinesiology', institution: 'Peshawar University', year: 2018 },
        ],
        achievements: [
          'Published 8 peer-reviewed research papers on lower-limb kinematics',
          'Chief Rehabilitation Officer for 2022 Regional Games',
          'Trained over 120 sports physical therapists in manual movement screening',
        ],
      },
      {
        name: 'Umar Farooq',
        title: 'Master Coach – Olympic Weightlifting & Barbell Sports',
        tagline: 'Mastering the kinetic chain through precision barbell mechanics.',
        specialty: 'Olympic Weightlifting, Powerlifting & Triple Extension',
        experience: '9+ Years Platform Experience',
        bio: 'Competitive weightlifting coach and technical director. Renowned for breaking down complex compound lifts into intuitive movement progressions for athletes of all disciplines.',
        phone: '+92 313 9000003',
        whatsapp: '+92 313 9000003',
        instagramUrl: 'https://instagram.com',
        order: 3,
        isActive: true,
        certifications: [
          { name: 'National Weightlifting Coach Level-2', issuingBody: 'Pakistan Weightlifting Federation', year: 2018 },
          { name: 'Strength & Conditioning Specialist', issuingBody: 'Asian Strength Council', year: 2020 },
        ],
        education: [
          { degree: 'B.S. Sports Sciences & Physical Education', institution: 'Gomal University', year: 2016 },
        ],
        achievements: [
          'Coached 4 national podium finishers in Olympic lifting',
          'Conducted 25+ barbell clinics across Khyber Pakhtunkhwa & Islamabad',
        ],
      },
      {
        name: 'Dr. Bilal Ahmed',
        title: 'Lead Exercise Physiologist & Sports Nutritionist',
        tagline: 'Fueling human performance with metabolic precision and science.',
        specialty: 'Metabolic Testing, VO2 Max, Lactate Dynamics & Nutrition',
        experience: '7+ Years Experience',
        bio: 'Exercise physiologist specializing in energy systems conditioning, heat acclimatization, and high-performance nutritional protocols for endurance and combat sports athletes.',
        phone: '+92 313 9000004',
        whatsapp: '+92 313 9000004',
        instagramUrl: 'https://instagram.com',
        order: 4,
        isActive: true,
        certifications: [
          { name: 'Certified Sports Nutritionist (CISSN)', issuingBody: 'ISSN', year: 2021 },
          { name: 'Exercise Physiology Specialist', issuingBody: 'American College of Sports Medicine', year: 2022 },
        ],
        education: [
          { degree: 'M.Sc. Human Nutrition & Dietetics', institution: 'Agricultural University', year: 2018 },
          { degree: 'Post-Grad Diploma in Sports Physiology', institution: 'Sports Institute', year: 2020 },
        ],
        achievements: [
          'Consultant for elite athletes in boxing, wrestling, and track',
          'Formulated custom hydration and carb-loading protocols for marathoners',
        ],
      },
    ];

    await Trainer.insertMany(additionalFaculty);
    console.log(`✅ ${additionalFaculty.length} additional faculty team members added.`);
  }

  console.log('\n🎉 Seeding complete. Exiting...');
  await mongoose.connection.close();
  process.exit(0);
};

seedData().catch((err) => {
  console.error('❌ Seeding failed:', err.message);
  process.exit(1);
});
