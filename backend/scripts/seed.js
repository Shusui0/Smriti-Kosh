require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Entry = require('../src/models/Entry');
const connectDB = require('../src/config/db');

const seedData = async () => {
  try {
    await connectDB();

    console.log('[Seed] Clearing existing collections...');
    await User.deleteMany({});
    await Entry.deleteMany({});

    console.log('[Seed] Creating demo users...');
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@smritikosh.org',
      password: 'adminPassword123',
      fullName: 'Archival Admin',
      role: 'admin'
    });

    const contributorUser = await User.create({
      username: 'ayush_scholar',
      email: 'scholar@smritikosh.org',
      password: 'scholarPassword123',
      fullName: 'Dr. Ayush Sharma',
      role: 'contributor'
    });

    console.log(`[Seed] Created Admin (${adminUser.email}) and Contributor (${contributorUser.email})`);

    const mockEntries = [
      // 1. Traditional Medicine (Phase 1) - Karnataka (IN-KA) - Approved
      {
        title: 'Kashaya Herbal Decoction for Seasonal Respiratory Wellness',
        description: 'A time-tested Malnad household remedy concocted using crushed black pepper, coriander seeds, cumin, dry ginger, and tulsi boiled in water and sweetened with jaggery. Traditionally consumed during monsoon transitions to reinforce pulmonary vigor.',
        transcript: 'Voice recorded narration by Malnad tribal elder explaining the exact ratio of roasted coriander to crushed dry ginger for monsoon flu prevention.',
        categoryNodeId: 'CAT-TRADMED',
        regionNodeId: 'IN-KA',
        countryCode: 'IN',
        phase: 1,
        sourceType: 'voice',
        language: 'kn',
        contributorName: 'Dr. Ayush Sharma',
        contributorContact: 'ayush@heritage.org',
        mediaUrl: 'http://localhost:5000/uploads/audio/kashaya_monsoon_tradition.mp3',
        status: 'approved',
        dateCollected: new Date('2025-09-12')
      },
      // 2. Traditional Medicine (Phase 1) - Tamil Nadu (IN-TN) - Approved
      {
        title: 'Nilavembu Kudineer Siddha Antiviral Formulation',
        description: 'Classical polyherbal Siddha medicine comprising Andrographis paniculata (Nilavembu) and eight other synergistic botanicals used for centuries across Thanjavur and Madurai to manage seasonal fevers, inflammation, and joint arthralgia.',
        transcript: null,
        categoryNodeId: 'CAT-TRADMED',
        regionNodeId: 'IN-TN',
        countryCode: 'IN',
        phase: 1,
        sourceType: 'text',
        language: 'ta',
        contributorName: 'Siddha Vaidya Murugan',
        contributorContact: 'murugan.vaidya@tngov.org',
        status: 'approved',
        dateCollected: new Date('2025-10-05')
      },
      // 3. Traditional Medicine (Phase 1) - Kerala (IN-KL) - Approved
      {
        title: 'Karkidaka Kanji Rejuvenative Monsoon Gruel',
        description: 'Medicinal rice porridge prepared during the monsoon month of Karkidakam incorporating Njavara rice, coconut milk, and a decoction of Dasapushpam (ten sacred herbs) to restore Agni (digestive fire) and cellular immunity.',
        transcript: null,
        categoryNodeId: 'CAT-TRADMED',
        regionNodeId: 'IN-KL',
        countryCode: 'IN',
        phase: 1,
        sourceType: 'file',
        language: 'ml',
        contributorName: 'Vaidyanarayanan Namboodiri',
        rawFileUrl: 'http://localhost:5000/uploads/docs/karkidaka_kanji_herbs_manuscript.pdf',
        status: 'approved',
        dateCollected: new Date('2025-07-20')
      },
      // 4. Traditional Culture (Phase 1) - Karnataka (IN-KA) - Approved
      {
        title: 'Yakshagana Tenkutittu Costume Dyeing and Headgear Craftsmanship',
        description: 'Centuries-old method of crafting lightweight wooden headgears (Kirita) from balsa wood (Polki mara), adorned with golden foil, mirrorwork, and naturally extracted mineral pigments for coastal Karnataka traditional theatrical performances.',
        transcript: 'Narration on sacred wood harvesting and pigment blending passed down through 5 generations of Yakshagana artisans in Udupi.',
        categoryNodeId: 'CAT-TRADCULT',
        regionNodeId: 'IN-KA',
        countryCode: 'IN',
        phase: 1,
        sourceType: 'voice',
        language: 'kn',
        contributorName: 'Shambhu Bhat',
        mediaUrl: 'http://localhost:5000/uploads/audio/yakshagana_craft_dialogue.mp3',
        status: 'approved',
        dateCollected: new Date('2025-11-18')
      },
      // 5. Traditional Culture (Phase 1) - Tamil Nadu (IN-TN) - Approved
      {
        title: 'Chettinad Athangudi Handmade Terracotta Floor Tile Craft',
        description: 'Heritage hand-cast decorative cement and clay tiles formulated with local river sand, natural oxide pigments, and glass surfaces. Preserved by artisan families in Athangudi village since the early 19th century.',
        transcript: null,
        categoryNodeId: 'CAT-TRADCULT',
        regionNodeId: 'IN-TN',
        countryCode: 'IN',
        phase: 1,
        sourceType: 'text',
        language: 'ta',
        contributorName: 'Meenakshi Ramanathan',
        status: 'approved',
        dateCollected: new Date('2025-08-30')
      },
      // 6. Traditional Culture (Phase 1) - Maharashtra (IN-MH) - Pending Moderation
      {
        title: 'Warli Indigenous Rice-Paste Sacred Wall Art (Chowk Murals)',
        description: 'Sacred ceremonial mural tradition created exclusively using rice flour paste, water, and chewing-stick twigs to honor Palghat, the goddess of fertility and wedding prosperity in Sahyadri foothills.',
        transcript: null,
        categoryNodeId: 'CAT-TRADCULT',
        regionNodeId: 'IN-MH',
        countryCode: 'IN',
        phase: 1,
        sourceType: 'file',
        language: 'mr',
        contributorName: 'Jivya Soma Trust',
        rawFileUrl: 'http://localhost:5000/uploads/docs/warli_chowk_ritual_art.jpg',
        status: 'pending',
        dateCollected: new Date('2026-01-14')
      },
      // 7. Folklore & Oral Tales (Phase 2) - Karnataka (IN-KA) - Approved
      {
        title: 'Legend of Onake Obavva and the Chitradurga Fortress Secret Crevice',
        description: 'Oral ballad recounted by Chitradurga folk minstrels depicting the valiant resistance of Obavva against invading troops using a wooden pestle (Onake) at Tanniru Bavi.',
        transcript: 'Ballad verse sung in Janapada metered rhyme by Chitradurga folk troupe.',
        categoryNodeId: 'CAT-FOLKLORE',
        regionNodeId: 'IN-KA',
        countryCode: 'IN',
        phase: 2,
        sourceType: 'voice',
        language: 'kn',
        contributorName: 'Janapada Parishat',
        mediaUrl: 'http://localhost:5000/uploads/audio/obavva_ballad.mp3',
        status: 'approved',
        dateCollected: new Date('2025-06-10')
      },
      // 8. Folklore & Oral Tales (Phase 2) - Kerala (IN-KL) - Approved
      {
        title: 'Theyyam Oral Chants of Muchilot Bhagavathi',
        description: 'Tottam Pattu ritual verses encapsulating the life, apotheosis, and protective benediction of Muchilot Bhagavathi, chanted by ritual performers before donning the sacred fiery crown.',
        transcript: null,
        categoryNodeId: 'CAT-FOLKLORE',
        regionNodeId: 'IN-KL',
        countryCode: 'IN',
        phase: 2,
        sourceType: 'text',
        language: 'ml',
        contributorName: 'Kannur Heritage Guild',
        status: 'approved',
        dateCollected: new Date('2025-05-02')
      },
      // 9. Regional History (Phase 2) - Tamil Nadu (IN-TN) - Approved
      {
        title: 'Grand Anicut (Kallanai) Hydraulic Engineering Chronicles',
        description: 'Historical accounts and stone epigraphs recording the 2nd-century CE water diversion dyke across the Kaveri River engineered under Chola monarch Karikalan to irrigate the delta.',
        transcript: null,
        categoryNodeId: 'CAT-HISTORY',
        regionNodeId: 'IN-TN',
        countryCode: 'IN',
        phase: 2,
        sourceType: 'text',
        language: 'ta',
        contributorName: 'Prof. S. Krishnan',
        status: 'approved',
        dateCollected: new Date('2025-04-14')
      },
      // 10. Traditional Medicine (Phase 1) - Rajasthan (IN-RJ) - Pending Moderation
      {
        title: 'Thar Desert Kair-Sangri Herbal Nutritional Decoctions',
        description: 'Traditional Marwari arid botanical preparation utilized by pastoral communities to prevent mineral deficiencies, regulate blood glucose, and endure extreme heat waves.',
        transcript: null,
        categoryNodeId: 'CAT-TRADMED',
        regionNodeId: 'IN-RJ',
        countryCode: 'IN',
        phase: 1,
        sourceType: 'text',
        language: 'hi',
        contributorName: 'Rathore Foundation',
        status: 'pending',
        dateCollected: new Date('2026-02-01')
      }
    ];

    console.log(`[Seed] Inserting ${mockEntries.length} mock archival entries...`);
    await Entry.insertMany(mockEntries);

    console.log('[Seed] Database seeding completed successfully!');
    console.log('----------------------------------------------------');
    console.log('Sample Credentials:');
    console.log('  Admin: admin@smritikosh.org / adminPassword123');
    console.log('  Contributor: scholar@smritikosh.org / scholarPassword123');
    console.log('----------------------------------------------------');

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('[Seed Error]:', err.message);
    process.exit(1);
  }
};

seedData();
