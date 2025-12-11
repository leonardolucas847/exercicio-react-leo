import { useEffect, useState } from 'react';
import styles from './formulario.module.css';
const Formulario = () =>{
    const  [valorPeso, setValorPeso] = useState('');
    const  [valorAltura, setValorAltura] = useState('');
    const [classification, SetClassification] = useState('');
    const [mostraValor, setMostravalor] = useState(false);
    
    const ClassificaIMC= () => {
        const imc = valorPeso/(valorAltura*valorAltura);
    if (imc < 18.5) {SetClassification('Baixo peso')}
    else if (imc < 25) {SetClassification ('Peso normal')}
    else if (imc < 30) {SetClassification ('Sobrepeso')}
    else if (imc < 35) {SetClassification ('Obesidade grau I')}
    else if (imc < 40) {SetClassification('Obesidade grau II')}
    else {SetClassification ('Obesidade grau III')}
    };

    const limparCampos = () => {
    setValorPeso('');
    setValorAltura('');
    SetClassification('');
    setMostravalor(false);
};
    useEffect (()=>{
        if(valorPeso && valorAltura){
            ClassificaIMC();
            setMostravalor(true);
        }
        else {
        setMostravalor(false);
        }
    }, [valorPeso, valorAltura])

    return (
        
        <div className="container">
        <form action="">
            <ul className={styles.form}>
                <li className={styles.formItem}>
                    <input type="number"  value={valorPeso}  placeholder="Informe seu peso(quilos)" onChange={e => setValorPeso (parseFloat(e.target.value)) }/>
                </li>
                <li className={styles.formItem}>
                    <input type="number"  value={valorAltura}  placeholder="Informe sua altura(metros)" onChange={e => setValorAltura (parseFloat(e.target.value)) }/>
                </li>
                <li className={styles.formItem}>
                    {mostraValor && 
                        (
                            <div><span>Seu indice de massa corporal é  <span className={styles.spandestaque}>{classification}</span></span>
                            </div>)
                        }
                    </li>
                    <li className={styles.formItem}>
                    </li>
                    {mostraValor && 
                        (
                        <div><button  onClick={limparCampos} type='button' >Atualizar</button>
                        </div>
                        )
                        }
            </ul>
        </form>
        </div>
        
    )
}
export default Formulario;
