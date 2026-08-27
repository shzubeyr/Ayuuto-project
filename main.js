document.addEventListener("DOMContentLoaded", () => {
    // =========================================================
    // AYUUTO MANAGER
    // Vanilla JavaScript + localStorage
    // =========================================================

    const STORAGE_KEY = "ayuutoMembers";

    // Get form elements
    const form = document.querySelector(".donation-section form");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const numberInput = document.getElementById("number");
    const donationInput = document.getElementById("donation");

    if (!form || !nameInput || !emailInput || !numberInput || !donationInput) {
        console.error("Required form elements were not found.");
        return;
    }

    // =========================================================
    // EXTRA CSS FOR MEMBERS LIST
    // This does not change your original design.
    // =========================================================

    const dynamicStyles = document.createElement("style");

    dynamicStyles.textContent = `
        .ayuuto-dashboard {
            width: 100%;
            max-width: 1100px;
            margin: 35px auto 0;
        }

        .ayuuto-stats {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 15px;
            margin-bottom: 30px;
        }

        .ayuuto-stat {
            background: #fff;
            border: 1px solid #e2dede;
            border-radius: 15px;
            padding: 20px 15px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.07);
        }

        .ayuuto-stat strong {
            display: block;
            color: #020747;
            font-size: 27px;
            margin-bottom: 7px;
        }

        .ayuuto-stat span {
            color: #666;
            font-size: 15px;
        }

        .ayuuto-members {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            text-align: left;
        }

        .ayuuto-member-card {
            background: #fff;
            border: 1px solid #e2dede;
            border-radius: 18px;
            padding: 22px;
            box-shadow: 0 6px 18px rgba(85, 38, 48, 0.08);
            transition: 0.25s ease;
        }

        .ayuuto-member-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.10);
        }

        .ayuuto-member-top {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 15px;
            margin-bottom: 15px;
        }

        .ayuuto-member-name {
            color: #020747;
            font-size: 23px;
            font-weight: 700;
            margin: 0 0 5px;
        }

        .ayuuto-member-id {
            color: #777;
            font-size: 12px;
            word-break: break-all;
        }

        .ayuuto-payment {
            display: flex;
            align-items: center;
            gap: 9px;
            cursor: pointer;
            font-weight: 700;
            white-space: nowrap;
            user-select: none;
        }

        .ayuuto-payment input {
            width: 20px;
            height: 20px;
            accent-color: #020747;
            cursor: pointer;
        }

        .ayuuto-paid {
            color: #16833b;
        }

        .ayuuto-unpaid {
            color: #c27a00;
        }

        .ayuuto-member-info {
            display: grid;
            gap: 8px;
            color: #555;
            font-size: 15px;
        }

        .ayuuto-member-info strong {
            color: #222;
        }

        .ayuuto-member-actions {
            display: flex;
            gap: 10px;
            margin-top: 18px;
        }

        .ayuuto-action {
            border: 0;
            border-radius: 7px;
            padding: 9px 15px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
        }

        .ayuuto-edit {
            background: #f8ad48;
            color: #111;
        }

        .ayuuto-delete {
            background: #552630;
            color: #fff;
        }

        .ayuuto-empty {
            grid-column: 1 / -1;
            padding: 35px 20px;
            border: 1px dashed #bdbdbd;
            border-radius: 15px;
            color: #777;
            text-align: center;
        }

        .ayuuto-message {
            margin: 15px auto 0;
            max-width: 868px;
            padding: 12px 15px;
            border-radius: 8px;
            display: none;
            font-size: 15px;
        }

        .ayuuto-message.show {
            display: block;
        }

        .ayuuto-message.error {
            background: #fff0f0;
            color: #a32020;
            border: 1px solid #efb2b2;
        }

        .ayuuto-message.success {
            background: #effaf2;
            color: #176b2e;
            border: 1px solid #b7dfbf;
        }

        /* EDIT MODAL */

        .ayuuto-modal-overlay {
            position: fixed;
            inset: 0;
            z-index: 9999;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: rgba(0, 0, 0, 0.55);
        }

        .ayuuto-modal-overlay.show {
            display: flex;
        }

        .ayuuto-modal {
            width: 100%;
            max-width: 550px;
            background: #fff;
            border-radius: 18px;
            padding: 25px;
            text-align: left;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
        }

        .ayuuto-modal h3 {
            margin: 0 0 20px;
            color: #020747;
            font-size: 26px;
        }

        .ayuuto-edit-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
        }

        .ayuuto-edit-group {
            display: flex;
            flex-direction: column;
            gap: 7px;
        }

        .ayuuto-edit-group.full {
            grid-column: 1 / -1;
        }

        .ayuuto-edit-group label {
            font-size: 14px;
            font-weight: 600;
            color: #222;
        }

        .ayuuto-edit-group input {
            width: 100%;
            height: 42px;
            border: 1px solid #bdbdbd;
            border-radius: 6px;
            padding: 0 12px;
            font-size: 15px;
            outline: none;
        }

        .ayuuto-modal-actions {
            display: flex;
            justify-content: flex-end;
            gap: 10px;
            margin-top: 20px;
        }

        .ayuuto-modal-actions button {
            width: auto;
            height: auto;
            margin: 0;
            padding: 10px 18px;
            border-radius: 7px;
            font-size: 15px;
        }

        .ayuuto-cancel {
            background: #e9e9e9;
            color: #222;
        }

        .ayuuto-save {
            background: #020747;
            color: #fff;
        }

        @media (max-width: 800px) {

            .ayuuto-stats {
                grid-template-columns: repeat(2, 1fr);
            }

            .ayuuto-members {
                grid-template-columns: 1fr;
            }
        }

        @media (max-width: 600px) {

            .ayuuto-stats {
                grid-template-columns: 1fr 1fr;
                gap: 10px;
            }

            .ayuuto-stat {
                padding: 15px 10px;
            }

            .ayuuto-stat strong {
                font-size: 22px;
            }

            .ayuuto-stat span {
                font-size: 13px;
            }

            .ayuuto-member-top {
                flex-direction: column;
            }

            .ayuuto-edit-grid {
                grid-template-columns: 1fr;
            }

            .ayuuto-edit-group.full {
                grid-column: auto;
            }
        }
    `;

    document.head.appendChild(dynamicStyles);


    // =========================================================
    // LOAD DATA FROM LOCAL STORAGE
    // =========================================================

    function loadMembers() {

        try {

            const savedData = localStorage.getItem(STORAGE_KEY);

            if (!savedData) {
                return [];
            }

            const parsedData = JSON.parse(savedData);

            if (!Array.isArray(parsedData)) {
                return [];
            }

            return parsedData.map(member => ({

                id: member.id || createId(),

                name: String(member.name || ""),

                email: String(member.email || ""),

                number: String(member.number || ""),

                donation: Number(member.donation) || 0,

                paid: member.paid === true,

                createdAt:
                    member.createdAt ||
                    new Date().toISOString()

            }));

        } catch (error) {

            console.error(
                "Could not read localStorage:",
                error
            );

            return [];
        }
    }


    // =========================================================
    // SAVE DATA
    // =========================================================

    function saveMembers() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(members)
            );

            return true;

        } catch (error) {

            console.error(
                "Could not save data:",
                error
            );

            showMessage(
                "Xogta lama kaydin.",
                "error"
            );

            return false;
        }
    }


    // =========================================================
    // CREATE UNIQUE ID
    // =========================================================

    function createId() {

        if (
            window.crypto &&
            typeof window.crypto.randomUUID === "function"
        ) {

            return window.crypto.randomUUID();
        }

        return (
            Date.now() +
            "-" +
            Math.random()
                .toString(36)
                .substring(2, 10)
        );
    }


    // Application state

    let members = loadMembers();


    // =========================================================
    // CREATE DASHBOARD
    // =========================================================

    const listHeading = [
        ...document.querySelectorAll(
            ".donation-section h3"
        )
    ].find(element =>
        element.textContent.includes(
            "Listiga Inta Bixisay"
        )
    );


    const dashboard = document.createElement("div");

    dashboard.className = "ayuuto-dashboard";


    const message = document.createElement("div");

    message.className = "ayuuto-message";


    const stats = document.createElement("div");

    stats.className = "ayuuto-stats";


    const membersList = document.createElement("div");

    membersList.className = "ayuuto-members";


    dashboard.append(
        message,
        stats,
        membersList
    );


    if (listHeading) {

        listHeading.insertAdjacentElement(
            "afterend",
            dashboard
        );

    } else {

        document
            .querySelector(".donation-section")
            .appendChild(dashboard);
    }


    // =========================================================
    // MESSAGE
    // =========================================================

    let messageTimer;

    function showMessage(
        text,
        type = "success"
    ) {

        clearTimeout(messageTimer);

        message.textContent = text;

        message.className =
            `ayuuto-message show ${type}`;


        messageTimer = setTimeout(() => {

            message.classList.remove("show");

        }, 3500);
    }


    // =========================================================
    // FORM VALIDATION
    // =========================================================

    function validateForm(
        name,
        email,
        number,
        donation
    ) {

        if (
            !name ||
            !email ||
            !number ||
            donation === ""
        ) {

            return "Fadlan buuxi dhammaan xogta loo baahan yahay.";
        }


        if (name.length < 2) {

            return "Magaca waa inuu ka koobnaadaa ugu yaraan 2 xaraf.";
        }


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            return "Fadlan geli email sax ah.";
        }


        const phonePattern =
            /^[0-9+\-\s()]{7,20}$/;


        if (!phonePattern.test(number)) {

            return "Fadlan geli number telefoon sax ah.";
        }


        const amount = Number(donation);


        if (
            !Number.isFinite(amount) ||
            amount <= 0
        ) {

            return "Ayuuto amount-ku waa inuu noqdaa lacag ka weyn 0.";
        }


        return null;
    }


    // =========================================================
    // ADD MEMBER
    // =========================================================

    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const name =
                nameInput.value.trim();


            const email =
                emailInput.value.trim();


            const number =
                numberInput.value.trim();


            const donation =
                donationInput.value.trim();


            const validationError =
                validateForm(
                    name,
                    email,
                    number,
                    donation
                );


            if (validationError) {

                showMessage(
                    validationError,
                    "error"
                );

                return;
            }


            // New members are ALWAYS unpaid.

            const newMember = {

                id: createId(),

                name: name,

                email: email,

                number: number,

                donation: Number(donation),

                paid: false,

                createdAt:
                    new Date().toISOString()
            };


            members.push(newMember);


            if (!saveMembers()) {

                return;
            }


            // Clear form

            form.reset();


            // Update list

            renderMembers();


            showMessage(
                `${name} si guul leh ayaa loo diiwaan geliyay. Weli lacag-bixin looma calaamadin.`,
                "success"
            );
        }
    );


    // =========================================================
    // FORMAT MONEY
    // =========================================================

    function formatAmount(amount) {

        return Number(amount).toLocaleString(
            "en-US",
            {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2
            }
        );
    }


    // =========================================================
    // RENDER STATISTICS
    // =========================================================

    function renderStats() {

        const totalMembers =
            members.length;


        const paidMembers =
            members.filter(
                member => member.paid
            );


        const unpaidMembers =
            members.filter(
                member => !member.paid
            );


        const totalCollected =
            paidMembers.reduce(
                (total, member) =>
                    total +
                    Number(member.donation || 0),
                0
            );


        stats.innerHTML = `

            <div class="ayuuto-stat">

                <strong>
                    ${totalMembers}
                </strong>

                <span>
                    Total Members
                </span>

            </div>


            <div class="ayuuto-stat">

                <strong>
                    ${paidMembers.length}
                </strong>

                <span>
                    Paid
                </span>

            </div>


            <div class="ayuuto-stat">

                <strong>
                    ${unpaidMembers.length}
                </strong>

                <span>
                    Unpaid
                </span>

            </div>


            <div class="ayuuto-stat">

                <strong>
                    $${formatAmount(totalCollected)}
                </strong>

                <span>
                    Total Collected
                </span>

            </div>

        `;
    }


    // =========================================================
    // RENDER MEMBERS
    // =========================================================

    function renderMembers() {

        renderStats();


        // No members

        if (members.length === 0) {

            membersList.innerHTML = `

                <div class="ayuuto-empty">

                    <strong>
                        Weli qof lama diiwaan gelin.
                    </strong>

                    <p style="margin-top:8px;">

                        Isticmaal form-ka kore si aad
                        u diiwaan geliso xubinta Ayuutada.

                    </p>

                </div>

            `;

            return;
        }


        membersList.innerHTML = "";


        // Display every member

        members.forEach(member => {

            const card =
                document.createElement("article");


            card.className =
                "ayuuto-member-card";


            // ============================
            // TOP SECTION
            // ============================

            const top =
                document.createElement("div");


            top.className =
                "ayuuto-member-top";


            const titleWrapper =
                document.createElement("div");


            const memberName =
                document.createElement("h4");


            memberName.className =
                "ayuuto-member-name";


            memberName.textContent =
                member.name;


            const memberId =
                document.createElement("div");


            memberId.className =
                "ayuuto-member-id";


            memberId.textContent =
                `ID: ${member.id}`;


            titleWrapper.append(
                memberName,
                memberId
            );


            // ============================
            // PAYMENT CHECKBOX
            // ============================

            const paymentLabel =
                document.createElement("label");


            paymentLabel.className =
                `ayuuto-payment ${member.paid
                    ? "ayuuto-paid"
                    : "ayuuto-unpaid"
                }`;


            const checkbox =
                document.createElement("input");


            checkbox.type =
                "checkbox";


            checkbox.checked =
                member.paid;


            checkbox.setAttribute(
                "aria-label",
                `Payment status for ${member.name}`
            );


            const paymentText =
                document.createElement("span");


            paymentText.textContent =
                member.paid
                    ? "✓ Lacagta waa bixiyay"
                    : "○ Lacagta weli ma bixin";


            paymentLabel.append(
                checkbox,
                paymentText
            );


            top.append(
                titleWrapper,
                paymentLabel
            );


            // ============================
            // MEMBER INFORMATION
            // ============================

            const info =
                document.createElement("div");


            info.className =
                "ayuuto-member-info";


            const email =
                document.createElement("div");


            email.innerHTML =
                "<strong>Email:</strong> ";


            email.appendChild(
                document.createTextNode(
                    member.email
                )
            );


            const phone =
                document.createElement("div");


            phone.innerHTML =
                "<strong>Number:</strong> ";


            phone.appendChild(
                document.createTextNode(
                    member.number
                )
            );


            const amount =
                document.createElement("div");


            amount.innerHTML =
                "<strong>Ayuuto:</strong> ";


            amount.appendChild(
                document.createTextNode(
                    `$${formatAmount(member.donation)}`
                )
            );


            const status =
                document.createElement("div");


            status.innerHTML =
                "<strong>Status:</strong> ";


            status.appendChild(
                document.createTextNode(
                    member.paid
                        ? "Paid"
                        : "Unpaid"
                )
            );


            info.append(
                email,
                phone,
                amount,
                status
            );


            // ============================
            // ACTION BUTTONS
            // ============================

            const actions =
                document.createElement("div");


            actions.className =
                "ayuuto-member-actions";


            const editButton =
                document.createElement("button");


            editButton.type =
                "button";


            editButton.className =
                "ayuuto-action ayuuto-edit";


            editButton.textContent =
                "Edit";


            const deleteButton =
                document.createElement("button");


            deleteButton.type =
                "button";


            deleteButton.className =
                "ayuuto-action ayuuto-delete";


            deleteButton.textContent =
                "Delete";


            actions.append(
                editButton,
                deleteButton
            );


            // Add everything to card

            card.append(
                top,
                info,
                actions
            );


            membersList.appendChild(card);


            // =================================================
            // PAYMENT CHECKBOX EVENT
            // =================================================

            checkbox.addEventListener(
                "change",
                () => {

                    const currentMember =
                        members.find(
                            item =>
                                item.id === member.id
                        );


                    if (!currentMember) {
                        return;
                    }


                    // Change payment status

                    currentMember.paid =
                        checkbox.checked;


                    // Save immediately

                    if (saveMembers()) {

                        renderMembers();


                        if (currentMember.paid) {

                            showMessage(
                                `${currentMember.name} waxaa loo calaamadeeyay inuu lacagta bixiyay.`,
                                "success"
                            );

                        } else {

                            showMessage(
                                `${currentMember.name} waxaa dib loogu celiyay xaaladda aan la bixin.`,
                                "success"
                            );
                        }
                    }
                }
            );


            // =================================================
            // EDIT BUTTON
            // =================================================

            editButton.addEventListener(
                "click",
                () => {

                    openEditModal(
                        member.id
                    );
                }
            );


            // =================================================
            // DELETE BUTTON
            // =================================================

            deleteButton.addEventListener(
                "click",
                () => {

                    const confirmed =
                        window.confirm(
                            `Ma hubtaa inaad tirtirayso ${member.name}?`
                        );


                    if (!confirmed) {
                        return;
                    }


                    members =
                        members.filter(
                            item =>
                                item.id !== member.id
                        );


                    if (saveMembers()) {

                        renderMembers();


                        showMessage(
                            `${member.name} waa la tirtiray.`,
                            "success"
                        );
                    }
                }
            );

        });
    }


    // =========================================================
    // EDIT MODAL
    // =========================================================

    const modalOverlay =
        document.createElement("div");


    modalOverlay.className =
        "ayuuto-modal-overlay";


    modalOverlay.innerHTML = `

        <div
            class="ayuuto-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ayuuto-edit-title"
        >

            <h3 id="ayuuto-edit-title">
                Wax ka beddel Xubinta
            </h3>


            <form id="ayuuto-edit-form">

                <div class="ayuuto-edit-grid">

                    <div class="ayuuto-edit-group full">

                        <label for="edit-name">
                            Magaca oo buuxa
                        </label>

                        <input
                            type="text"
                            id="edit-name"
                            required
                        >

                    </div>


                    <div class="ayuuto-edit-group">

                        <label for="edit-email">
                            Email
                        </label>

                        <input
                            type="email"
                            id="edit-email"
                            required
                        >

                    </div>


                    <div class="ayuuto-edit-group">

                        <label for="edit-number">
                            Number
                        </label>

                        <input
                            type="tel"
                            id="edit-number"
                            required
                        >

                    </div>


                    <div class="ayuuto-edit-group full">

                        <label for="edit-donation">
                            Ayuuto Amount
                        </label>

                        <input
                            type="number"
                            id="edit-donation"
                            min="0.01"
                            step="0.01"
                            required
                        >

                    </div>

                </div>


                <div class="ayuuto-modal-actions">

                    <button
                        type="button"
                        class="ayuuto-cancel"
                    >
                        Cancel
                    </button>


                    <button
                        type="submit"
                        class="ayuuto-save"
                    >
                        Save Changes
                    </button>

                </div>

            </form>

        </div>

    `;


    document.body.appendChild(
        modalOverlay
    );


    const editForm =
        document.getElementById(
            "ayuuto-edit-form"
        );


    const editName =
        document.getElementById(
            "edit-name"
        );


    const editEmail =
        document.getElementById(
            "edit-email"
        );


    const editNumber =
        document.getElementById(
            "edit-number"
        );


    const editDonation =
        document.getElementById(
            "edit-donation"
        );


    const cancelEditButton =
        modalOverlay.querySelector(
            ".ayuuto-cancel"
        );


    let editingMemberId = null;


    // =========================================================
    // OPEN EDIT MODAL
    // =========================================================

    function openEditModal(memberId) {

        const member =
            members.find(
                item =>
                    item.id === memberId
            );


        if (!member) {
            return;
        }


        editingMemberId =
            memberId;


        editName.value =
            member.name;


        editEmail.value =
            member.email;


        editNumber.value =
            member.number;


        editDonation.value =
            member.donation;


        modalOverlay.classList.add(
            "show"
        );


        editName.focus();
    }


    // =========================================================
    // CLOSE EDIT MODAL
    // =========================================================

    function closeEditModal() {

        editingMemberId = null;

        modalOverlay.classList.remove(
            "show"
        );

        editForm.reset();
    }


    cancelEditButton.addEventListener(
        "click",
        closeEditModal
    );


    // Close by clicking outside

    modalOverlay.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                modalOverlay
            ) {

                closeEditModal();
            }
        }
    );


    // Close with ESC

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                modalOverlay.classList.contains(
                    "show"
                )
            ) {

                closeEditModal();
            }
        }
    );


    // =========================================================
    // SAVE EDITED MEMBER
    // =========================================================

    editForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const member =
                members.find(
                    item =>
                        item.id ===
                        editingMemberId
                );


            if (!member) {

                closeEditModal();

                return;
            }


            const name =
                editName.value.trim();


            const email =
                editEmail.value.trim();


            const number =
                editNumber.value.trim();


            const donation =
                editDonation.value.trim();


            const validationError =
                validateForm(
                    name,
                    email,
                    number,
                    donation
                );


            if (validationError) {

                showMessage(
                    validationError,
                    "error"
                );

                return;
            }


            // Update information

            member.name =
                name;


            member.email =
                email;


            member.number =
                number;


            member.donation =
                Number(donation);


            /*
                IMPORTANT:
                We do NOT change member.paid here.

                If the member was already paid,
                they remain paid after editing.
            */


            if (saveMembers()) {

                renderMembers();

                closeEditModal();


                showMessage(
                    `${name} xogtiisa waa la cusboonaysiiyay.`,
                    "success"
                );
            }
        }
    );


    // =========================================================
    // MOBILE NAVIGATION
    // =========================================================

    const menuButton =
        document.getElementById(
            "menu-btn"
        );


    const navLinks =
        document.getElementById(
            "nav-links"
        );


    if (
        menuButton &&
        navLinks
    ) {

        menuButton.addEventListener(
            "click",
            () => {

                navLinks.classList.toggle(
                    "open"
                );
            }
        );


        navLinks
            .querySelectorAll("a")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    () => {

                        navLinks.classList.remove(
                            "open"
                        );
                    }
                );
            });
    }


    // =========================================================
    // INITIAL LOAD
    // =========================================================

    renderMembers();

});