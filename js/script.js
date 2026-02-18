 // --- LÓGICA DE AGENDAMENTO (JAIZIN) ---
        let currentMode = ''; 

        function checkDateRule() {
            const dateInput = document.getElementById('dateSelect').value;
            const timeContainer = document.getElementById('timeContainer');
            const alertBox = document.getElementById('dynamicAlert');
            const btn = document.getElementById('actionButton');
            const btnSpan = btn.querySelector('span');

            if (!dateInput) {
                currentMode = 'none';
                return;
            }

            const dateObj = new Date(dateInput);
            const dayOfWeek = dateObj.getUTCDay(); // 0=Dom, 1=Seg...

            alertBox.style.display = 'block';

            if (dayOfWeek === 0) {
                // DOMINGO
                currentMode = 'closed';
                timeContainer.style.display = 'none';
                alertBox.innerHTML = "<i class='fas fa-store-slash'></i> <b>Fechado no Domingo!</b>";
                alertBox.style.borderColor = "#e74c3c";
                btnSpan.innerText = "Fechado";
                btn.style.background = "#333";
            } 
            else if (dayOfWeek >= 1 && dayOfWeek <= 3) {
                // SEG - QUA (ORDEM DE CHEGADA)
                currentMode = 'arrival';
                timeContainer.style.display = 'none';
                alertBox.innerHTML = "<i class='fas fa-walking'></i> <b>Ordem de Chegada!</b><br>Segunda a Quarta não agendamos horário.";
                alertBox.style.borderColor = "#fff";
                btnSpan.innerText = "Avisar que estou indo";
                btn.style.background = "var(--chrome-gradient)";
            } 
            else {
                // QUI - SAB (AGENDAMENTO)
                currentMode = 'schedule';
                timeContainer.style.display = 'block'; 
                alertBox.innerHTML = "<i class='far fa-calendar-check'></i> <b>Agendamento Disponível!</b>";
                alertBox.style.borderColor = "#00ff00";
                btnSpan.innerText = "Confirmar Agendamento";
                btn.style.background = "#fff";
            }
        }

        function processBooking() {
            const nome = document.getElementById('clientName').value;
            const servico = document.getElementById('serviceSelect').value;
            const barbeiro = document.getElementById('barberSelect').value;
            const data = document.getElementById('dateSelect').value;
            
            if(!nome || !data) { alert("Preencha seu nome e a data!"); return; }
            if(currentMode === 'closed') { alert("Estamos fechados neste dia."); return; }

            let mensagem = "";
            const dataFormatada = new Date(data).toLocaleDateString('pt-BR', {timeZone: 'UTC'});

            if (currentMode === 'arrival') {
                mensagem = `Fala Jaizin!%0A%0A*Vou colar aí (Ordem de Chegada)*%0A*Nome:* ${nome}%0A*Data:* ${dataFormatada}%0A*Serviço:* ${servico}%0A%0ATem muita fila?`;
            } else if (currentMode === 'schedule') {
                const hora = document.getElementById('timeSelect').value;
                mensagem = `Fala Jaizin!%0A%0A*Quero Agendar*%0A*Nome:* ${nome}%0A*Data:* ${dataFormatada}%0A*Hora:* ${hora}%0A*Serviço:* ${servico}%0A%0AConfirma pra mim?`;
            }

            window.open(`https://wa.me/5532988699091?text=${mensagem}`, '_blank');
        }

        function toggleTheme() {
            const body = document.body;
            body.classList.toggle('light-theme');
            const icon = document.querySelector('.theme-toggle i');
            if(body.classList.contains('light-theme')){ icon.classList.replace('fa-sun', 'fa-moon'); localStorage.setItem('theme', 'light'); } 
            else { icon.classList.replace('fa-moon', 'fa-sun'); localStorage.setItem('theme', 'dark'); }
        }
        if(localStorage.getItem('theme') === 'light') { document.body.classList.add('light-theme'); document.querySelector('.theme-toggle i').classList.replace('fa-sun', 'fa-moon'); }

        function scrollServices(direction) {
            const track = document.getElementById('servicesTrack');
            track.scrollBy({ left: direction * 175, behavior: 'smooth' });
        }